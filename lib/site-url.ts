/**
 * Public URL of the site.
 * Priority: explicit BETTER_AUTH_URL → Vercel production URL (auto-set by
 * Vercel, e.g. my-portfolio.vercel.app) → current deployment URL → localhost.
 */
const withHttps = (host?: string) => (host ? `https://${host}` : undefined);

export const siteUrl =
  process.env.BETTER_AUTH_URL ||
  withHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  withHttps(process.env.VERCEL_URL) ||
  "http://localhost:3000";

/** Every origin this deployment can legitimately be reached on. */
export const trustedOrigins = [
  siteUrl,
  withHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  withHttps(process.env.VERCEL_URL),
  withHttps(process.env.VERCEL_BRANCH_URL),
].filter((v): v is string => Boolean(v));
