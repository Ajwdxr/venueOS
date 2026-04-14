import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE } from "@/lib/constants/app";

export function withAdminRouteProtection(request: NextRequest) {
  const isLoginRoute = request.nextUrl.pathname.startsWith("/admin/login");

  if (isLoginRoute) {
    return NextResponse.next();
  }

  const adminSession = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;

  if (!adminSession) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("redirectTo", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}
