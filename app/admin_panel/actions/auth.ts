"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/server/auth";
import { prisma } from "@/lib/server/db";
import { adminEnv, safeEqual, syncAdminUser } from "@/lib/server/admin";
import { clearHits, clientIp, isRateLimited, recordHit } from "@/lib/server/rate-limit";
import { loginSchema } from "@/lib/validators";

export type LoginState = { error?: string };

const WINDOW = 15 * 60 * 1000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = await clientIp();
  const ipKey = `login:${ip}`;
  const globalKey = "login:global";

  if (
    (await isRateLimited(ipKey, 5, WINDOW)) ||
    (await isRateLimited(globalKey, 100, 60 * 60 * 1000))
  ) {
    return { error: "Too many attempts. Please try again in 15 minutes." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  let env: ReturnType<typeof adminEnv>;
  try {
    env = adminEnv();
  } catch {
    return { error: "Admin login is not configured on the server." };
  }

  // Evaluate both comparisons (no short-circuit) to keep timing uniform.
  const emailOk = parsed.success ? safeEqual(parsed.data.email, env.email) : false;
  const passOk = parsed.success ? safeEqual(parsed.data.password, env.password) : false;

  if (!parsed.success || !emailOk || !passOk) {
    await recordHit(ipKey);
    await recordHit(globalKey);
    await sleep(400 + Math.floor(Math.random() * 400));
    return { error: "Invalid email or password." };
  }

  try {
    await syncAdminUser();
    // Single active admin session: revoke every previous session first.
    await prisma.session.deleteMany({ where: { user: { email: env.email } } });
    await auth.api.signInEmail({
      body: { email: env.email, password: env.password },
      headers: await headers(),
    });
  } catch (err) {
    console.error("[admin] sign-in failed", err);
    return { error: "Sign-in failed. Check server logs." };
  }

  await clearHits(ipKey);
  redirect("/admin_panel");
}

export async function logoutAction() {
  try {
    await auth.api.signOut({ headers: await headers() });
  } catch {
    /* already signed out */
  }
  redirect("/admin_panel/login");
}
