import type { NextRequest } from 'next/server';

import { NextResponse } from 'next/server';

import { ROUTES } from '@/utils/constants';

const NO_AUTH_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER] as const;

export async function proxy(request: NextRequest) {
  const accessToken = request.cookies?.get?.('access_token')?.value;

  // TODO: fix any
  if (!accessToken && !NO_AUTH_ROUTES.includes(request.nextUrl.pathname as any)) {
    return NextResponse.redirect(new URL(ROUTES.LOGIN, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
