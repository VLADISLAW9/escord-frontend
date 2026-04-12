import type { NextRequest } from 'next/server';

import { NextResponse } from 'next/server';

import { ROUTES } from '@/utils/constants';

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies?.get?.('access_token')?.value;

  if (!accessToken && request.nextUrl.pathname !== ROUTES.LOGIN) {
    return NextResponse.redirect(new URL(ROUTES.LOGIN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
