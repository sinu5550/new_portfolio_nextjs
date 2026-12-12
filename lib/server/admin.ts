import "server-only";
import { timingSafeEqual, createHash } from "node:crypto";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export function adminEnv() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error(
      "ADMIN_EMAIL / ADMIN_PASSWORD are not configured (password must be ≥ 12 chars)."
    );
  }
  return { email, password };
}

/** Constant-time string comparison (hash first so lengths always match). */
export function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Makes sure the DB admin user mirrors the credentials in env.
 * The env is the single source of truth: changing ADMIN_PASSWORD in env
 * rotates the stored hash on the next successful login.
 */
export async function syncAdminUser() {
  const { email, password } = adminEnv();
  const ctx = await auth.$context;
  const existing = await ctx.internalAdapter.findUserByEmail(email, {
    includeAccounts: true,
  });

  if (!existing) {
    const hash = await ctx.password.hash(password);
    const user = await ctx.internalAdapter.createUser({
      email,
      name: "Admin",
      emailVerified: true,
    }, { method: "email-password" });
    await ctx.internalAdapter.linkAccount({
      userId: user.id,
      providerId: "credential",
      accountId: user.id,
      password: hash,
    });
    return;
  }

  const credential = existing.accounts.find((a) => a.providerId === "credential");
  if (!credential?.password) {
    await ctx.internalAdapter.linkAccount({
      userId: existing.user.id,
      providerId: "credential",
      accountId: existing.user.id,
      password: await ctx.password.hash(password),
    });
    return;
  }
  const matches = await ctx.password.verify({ hash: credential.password, password });
  if (!matches) {
    await ctx.internalAdapter.updatePassword(
      existing.user.id,
      await ctx.password.hash(password)
    );
  }
}

/** Returns the session only if it belongs to the env-configured admin.
 *  Wrapped in React cache(): layout + page share ONE lookup per request. */
export const getAdminSession = cache(async () => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return null;
    const { email } = adminEnv();
    if (session.user.email.toLowerCase() !== email) return null;
    return session;
  } catch {
    return null;
  }
});

/** Use at the top of every admin page / server action. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin_panel/login");
  return session;
}
