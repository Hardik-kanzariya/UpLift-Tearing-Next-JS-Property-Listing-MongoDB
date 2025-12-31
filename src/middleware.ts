import { NextRequest, NextResponse } from "next/server";
import { ROLES } from "@/config";

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  const token = req.cookies.get("token")?.value || "";
  const role = req.cookies.get("role")?.value || "";

  console.log("token==>", token);
  
  // Check if valid token + valid role only
  const isLoggedIn =
    token &&
    [ROLES.ADMIN, ROLES.OWNER, ROLES.SERVICE_PROVIDER, ROLES.USER].includes(
      role as ROLES
    );

  // Public Pages
  const isPublic =
    pathname === "/" || pathname.startsWith("/properties-list");

  // Auth Pages
  const isAuthPage =
    pathname.startsWith("/login") || pathname.startsWith("/register");

  // Protected routes
  const isAdminRoute = pathname.startsWith("/admin-dashboard");
  const isProviderRoute = pathname.startsWith("/service-provider-dashboard");
  const isUserRoute = pathname.startsWith("/user-dashboard");

  // BLOCK LOGGED-IN USERS FROM /login & /register
  if (isAuthPage && isLoggedIn) {
    if (role === ROLES.ADMIN) {
      return NextResponse.redirect(new URL("/admin-dashboard", req.url));
    }
    if ([ROLES.OWNER, ROLES.SERVICE_PROVIDER].includes(role as ROLES)) {
      return NextResponse.redirect(
        new URL("/service-provider-dashboard", req.url)
      );
    }
    if (role === ROLES.USER) {
      return NextResponse.redirect(
        new URL("/user-dashboard", req.url)
      );
    }
  }

  // ADMIN PROTECTED
  if (isAdminRoute) {
    if (!isLoggedIn && role !== ROLES.ADMIN) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // PROVIDER / OWNER PROTECTED
  if (isProviderRoute) {
    if (
      !isLoggedIn &&
      ![ROLES.OWNER, ROLES.SERVICE_PROVIDER, ROLES.USER].includes(role as ROLES)
    ) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // Public allowed
  if (isPublic) return NextResponse.next();

  // Fallback: any protected route
  if (!isLoggedIn && isPublic ) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/register",
    "/properties-list/:path*",
    "/admin-dashboard/:path*",
    "/service-provider-dashboard/:path*",
    "/user-dashboard/:path*",
  ],
};
