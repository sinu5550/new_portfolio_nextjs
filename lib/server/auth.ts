import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./db";
import { siteUrl, trustedOrigins } from "../site-url";

const isProd = process.env.NODE_ENV === "production";

/**
 * Better Auth is used ONLY for the single admin account.
 * - Public sign-up is disabled.
 * - No HTTP auth routes are mounted (there is no /api/auth/*): login and
 *   logout run exclusively through guarded server actions, which keeps the
 *   attack surface to a single rate-limited entry point.
 */
export const auth = betterAuth({
  appName: "Siyan Portfolio Admin",
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: siteUrl,
  trustedOrigins,
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 12,
    maxPasswordLength: 128,
  },
  session: {
    expiresIn: 60 * 60 * 12, // 12 hours
    updateAge: 60 * 60, // refresh at most hourly
    // Signed, short-lived session cache in the cookie: skips a DB round-trip on
    // most admin navigations. Sign-out clears it immediately.
    cookieCache: { enabled: true, maxAge: 2 * 60 },
  },
  advanced: {
    cookiePrefix: "sp_admin",
    useSecureCookies: isProd,
    defaultCookieAttributes: {
      httpOnly: true,
      sameSite: "strict",
      secure: isProd,
      path: "/",
    },
  },
  plugins: [nextCookies()],
});

export type AdminSession = typeof auth.$Infer.Session;
