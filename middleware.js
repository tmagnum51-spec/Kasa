import { NextResponse } from "next/server";

const PROTECTED_EXACT = ["/profile"];
const PROTECTED_PREFIXES = ["/home/"]; // protège /home/123, /home/123/edit, etc.

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const currentPath = request.nextUrl.pathname;

  const isProtectedRoute =
    PROTECTED_EXACT.includes(currentPath) ||
    PROTECTED_PREFIXES.some((prefix) => currentPath.startsWith(prefix));

  if (isProtectedRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", currentPath);
    return NextResponse.redirect(loginUrl);
  }

  if (currentPath === "/login" && token) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/register",
    "/a-propos",
    "/profile/:path*",
    "/home/:path*",
  ],
};