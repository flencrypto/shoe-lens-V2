import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/session";

const protectedPaths = ["/dashboard", "/products", "/listings", "/inventory", "/connectors", "/settings", "/api"]; 
const publicApiPaths = ["/api/auth/signin", "/api/auth/signout"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));
  const isPublicApi = publicApiPaths.some((path) => pathname.startsWith(path));

  if (!isProtected || isPublicApi) {
    return NextResponse.next();
  }

  const session = request.cookies.get(SESSION_COOKIE)?.value;
  if (session) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const redirectUrl = new URL("/signin", request.url);
  redirectUrl.searchParams.set("from", pathname);
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/products/:path*", "/listings/:path*", "/inventory/:path*", "/connectors/:path*", "/settings/:path*", "/api/:path*"],
};
