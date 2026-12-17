import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const currentPath = request.nextUrl.pathname;

  const protectedRoutes = ['/profile',];
  
  const isProtectedRoute = protectedRoutes.some((route) => currentPath.startsWith(route));


// Si c'est une route protégée et qu'il n'y a pas de token -> Redirection vers /login
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));

  }
  if (currentPath.startsWith('/login') && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }
  return NextResponse.next();
}

  export const config = {
    matcher: [
      '/(auth)/login',
      '/(auth)/register',
      '/(auth)/a-propos',
      '/(protected)/profile',
      '/(protected)/home',

    ]
  };
