import { NextResponse } from 'next/server';

import { ROUTES } from '@/utils/constants';

const authRoutes = [ROUTES.APP];

export default async function middleware(request: any) {
  const { pathname } = request.nextUrl;

  if (authRoutes.some((route) => pathname.startsWith(route))) {
    const loginUrl = new URL(ROUTES.LOGIN, request.url);
    return NextResponse.redirect(loginUrl);
  }
}
