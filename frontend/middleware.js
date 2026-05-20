import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("role")?.value;

  const path = req.nextUrl.pathname;

  // ❌ belum login
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // ❌ role superadmin only
  if (path.startsWith("/superadmin") && role !== "superadmin") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // ❌ admin area
  if (path.startsWith("/admin") && role !== "admin" && role !== "superadmin") {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  return NextResponse.next();
}

// path yang diprotek
export const config = {
  matcher: ["/admin/:path*", "/superadmin/:path*", "/dashboard/:path*"],
};