import type { NextRequest } from "next/server";
import { withAdminRouteProtection } from "@/lib/supabase/middleware";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return withAdminRouteProtection(request);
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
