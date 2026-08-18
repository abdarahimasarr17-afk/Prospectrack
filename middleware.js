import { updateSession } from '@/lib/supabase/middleware'

import { NextResponse } from 'next/server';

export async function middleware(request) {
  try {
    // Timeout de 1 seconde pour éviter l'erreur 504 (MIDDLEWARE_INVOCATION_TIMEOUT) de Vercel
    return await Promise.race([
      updateSession(request),
      new Promise((resolve) => setTimeout(() => resolve(NextResponse.next()), 1000))
    ]);
  } catch (e) {
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
