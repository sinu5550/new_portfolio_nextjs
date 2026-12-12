# Intisar Ahmed Siyan — Portfolio

Next.js 16 portfolio with a built-in, protected admin panel at `/admin_panel`.

**Stack:** Next.js (App Router, ISR, Server Actions) · Prisma · Supabase Postgres · Better Auth · Tailwind · Lenis · Motion

## Local setup

```bash
npm install
cp .env.example .env      # fill in values
npm run db:deploy         # apply migrations
npm run db:seed           # seed content (only fills empty tables)
npm run dev
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `DATABASE_URL` | Supabase transaction pooler (port 6543, `?pgbouncer=true&connection_limit=5`) |
| `DIRECT_URL` | Supabase session pooler (port 5432) — used for migrations |
| `BETTER_AUTH_SECRET` | 32+ random bytes (`openssl rand -base64 32`) |
| `BETTER_AUTH_URL` | Optional. Leave unset on Vercel — the `*.vercel.app` URL is detected automatically. Set it only for a custom domain. |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | The only credentials that can sign in. Password ≥ 12 chars. Changing them in env rotates the login on next sign-in. |

Special characters in the DB password must be URL-encoded (`@` → `%40`).

## Deploy (Vercel)

1. Add the env vars above (skip `BETTER_AUTH_URL`) in **Vercel → Project → Settings → Environment Variables**.
2. Deploy. The build runs `prisma generate && next build`.
3. After changing `prisma/schema.prisma`, run `npm run db:migrate` locally (creates + applies a migration) and commit the migration.

## Admin security

- Single admin, credentials only from env; sign-up disabled; no public `/api/auth` routes.
- Login is rate-limited (5 failed attempts / 15 min per IP, stored in Postgres) with constant-time comparison.
- Session cookie: `HttpOnly`, `Secure`, `SameSite=Strict`, 12h lifetime, one active session.
- Every admin page and server action re-checks the session; all input validated with zod.
- Server Actions reject cross-origin requests (CSRF); strict security headers + CSP; admin is `noindex`.
- Row Level Security is enabled on every table, so Supabase's public REST API (anon key) cannot read or write data.
