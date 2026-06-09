import { NextRequest, NextResponse } from "next/server";

const ADMIN_PREFIX = "/admin";
const LOGIN_PATH = "/admin/login";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only run on /admin/* routes
  if (!pathname.startsWith(ADMIN_PREFIX)) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get("refresh_token");
  const isLoginPage = pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`);

  // Authenticated user hitting the login page → redirect to dashboard
  if (isLoginPage && refreshToken) {
    return NextResponse.redirect(new URL("/admin/analytics", request.url));
  }

  // Unauthenticated user hitting any admin page → redirect to login
  if (!isLoginPage && !refreshToken) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
