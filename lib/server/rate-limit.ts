import "server-only";
import { headers } from "next/headers";
import { prisma } from "./db";

/** Best-effort client IP (Vercel sets x-forwarded-for / x-real-ip). */
export async function clientIp(): Promise<string> {
  const h = await headers();
  const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || h.get("x-real-ip") || "unknown";
}

/**
 * Sliding-window limiter stored in Postgres so it works across serverless
 * instances. Returns true when the request is allowed.
 */
export async function isRateLimited(key: string, limit: number, windowMs: number) {
  const since = new Date(Date.now() - windowMs);
  const count = await prisma.rateLimitHit.count({
    where: { key, createdAt: { gte: since } },
  });
  return count >= limit;
}

export async function recordHit(key: string) {
  await prisma.rateLimitHit.create({ data: { key } });
  // opportunistic cleanup of old rows
  if (Math.random() < 0.05) {
    await prisma.rateLimitHit.deleteMany({
      where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
    });
  }
}

export async function clearHits(key: string) {
  await prisma.rateLimitHit.deleteMany({ where: { key } });
}
