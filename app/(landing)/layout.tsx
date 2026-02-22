'use client';
// FIXME: need i18n support for ssr

import type { ReactNode } from 'react';

import Link from 'next/link';

import { I18nText } from '@/components/i18n';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/utils/constants';

interface LandingLayoutProps {
  children: ReactNode;
}

const LandingLayout = ({ children }: LandingLayoutProps) => (
  <div className='px-50 py-20 antialiased'>
    <header className='mb-20 flex justify-between'>
      <h1 className='text-2xl font-bold'>ESCORD</h1>
      <Button asChild size='lg'>
        <Link href={ROUTES.APP}>
          <I18nText path='page.landing.button.openEscord' />
        </Link>
      </Button>
    </header>
    <main>{children}</main>
  </div>
);

export default LandingLayout;
