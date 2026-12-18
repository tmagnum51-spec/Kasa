import { NextResponse } from 'next/server';

function clearAuthCookie(response) {
  response.cookies.set({
    name: 'token',
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}

export async function POST(request) {
  const contentType = request.headers.get('content-type') || '';

  // Si appelé depuis un <form action="/api/logout" method="POST">
  if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
    const response = NextResponse.redirect(new URL('/login', request.url), {
      status: 303,
    });
    return clearAuthCookie(response);
  }

  // Si appelé en fetch() JSON côté client
  const response = NextResponse.json({ success: true });
  return clearAuthCookie(response);
}