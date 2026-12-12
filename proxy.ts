import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Edge gate for the admin area. This is an optimistic check (cookie present)
 * that keeps unauthenticated traffic away from admin pages; the real session
 * validation happens server-side in the admin layout and in every action.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isLogin = pathname === "/admin_panel/login";
  const hasSession = Boolean(getSessionCookie(req, { cookiePrefix: "sp_admin" }));

  if (!isLogin && !hasSession) {
    return NextResponse.redirect(new URL("/admin_panel/login", req.url));
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.headers.set("Cache-Control", "no-store, max-age=0");
  return res;
}

export const config = {
  matcher: ["/admin_panel", "/admin_panel/:path*"],
};
