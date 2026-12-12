"use server";

import { prisma } from "@/lib/server/db";
import { clientIp, isRateLimited, recordHit } from "@/lib/server/rate-limit";
import { contactSchema } from "@/lib/validators";

export type ContactState = { ok?: boolean; error?: string };

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    body: formData.get("body"),
    company: formData.get("company") ?? "",
  });
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return { ok: true };
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const key = `contact:${await clientIp()}`;
    if (await isRateLimited(key, 3, 60 * 60 * 1000)) {
      return { error: "You've sent a few messages already — please try again later." };
    }
    await recordHit(key);
    const { name, email, body } = parsed.data;
    await prisma.message.create({ data: { name, email, body } });
    return { ok: true };
  } catch (err) {
    console.error("[contact]", err);
    return { error: "Couldn't send right now. Please email me directly." };
  }
}
