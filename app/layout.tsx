import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Geist, Geist_Mono, Inter } from 'next/font/google';

import { Toaster } from '@/components/ui/sonner';
import enLocales from '@/public/static/locales/en.json';

import { Provider } from './provider';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Escord'
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => (
  <html className={inter.variable} lang='en'>
    <Provider i18n={{ locale: 'en', messages: enLocales }}>
      <body className={`${geistSans.variable} ${geistMono.variable} dark`}>{children}</body>
      <Toaster position='bottom-right' />
    </Provider>
  </html>
);

export default RootLayout;
