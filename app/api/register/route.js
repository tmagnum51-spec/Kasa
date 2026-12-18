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
    const backendResponse = await fetch(`${baseUrl}/auth/register`, {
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
          message: data?.message || data?.error || "Erreur lors de l'inscription",
          error: data?.error,
        },
        { status: backendResponse.status || 400 }
      );
    }

    // 3. Récupération du token depuis l'API
    const token = data?.token ?? data?.data?.token;
    const user = data?.user ?? data?.data?.user;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Token manquant dans la réponse du serveur' },
        { status: 502 }
      );
    }

    // 4. Création de la réponse et stockage du token dans un Cookie HttpOnly sécurisé
    const response = NextResponse.json(
      { success: true, user },
      { status: backendResponse.status || 201 }
    );

    response.cookies.set({
      name: 'token',
      value: token,
      httpOnly: true, // Empêche le JS côté client de lire le token (Anti-XSS)
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 jours
    });

    return response;
  } catch (error) {
    console.error('POST /api/auth/register error:', error);
    return NextResponse.json(
      { success: false, message: 'Erreur de connexion au serveur' },
      { status: 500 }
    );
  }
}