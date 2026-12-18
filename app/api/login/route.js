import { API_URL } from '@/app/service/api';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    if (!API_URL) {
      return NextResponse.json(
        { success: false, message: 'API_URL non configurée' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const baseUrl = API_URL.replace(/\/+$/, '');

    // 1. Appel vers le backend
    const backendResponse = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    const rawText = await backendResponse.text();
    let data = null;
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      data = null;
    }

    // 2. Gestion des erreurs renvoyées par le backend
    if (!backendResponse.ok || data?.success === false) {
      return NextResponse.json(
        {
          success: false,
          message: data?.message || data?.error || 'Identifiants invalides',
          error: data?.error,
        },
        { status: backendResponse.ok ? 401 : backendResponse.status }
      );
    }

    // 3. Récupération du token et de l'utilisateur
    const token = data?.token ?? data?.data?.token;
    const user = data?.user ?? data?.data?.user;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token manquant dans la réponse du serveur' },
        { status: 502 }
      );
    }

    // 4. Stockage du token dans un Cookie HttpOnly
    const response = NextResponse.json({
      success: true,
      user,
    });

    response.cookies.set({
      name: 'token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('POST /api/auth/login error:', error);
    return NextResponse.json(
      { success: false, message: 'Erreur de connexion au serveur' },
      { status: 500 }
    );
  }
}