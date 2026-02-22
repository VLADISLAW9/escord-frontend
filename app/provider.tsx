'use client';

import type { ReactNode } from 'react';

import type { I18nProviderProps } from '@/utils/context/i18n';

import { I18nProvider } from '@/utils/context/i18n';

interface ProviderProps {
  children: ReactNode;
  i18n: Omit<I18nProviderProps, 'children'>;
}

export const Provider = ({ i18n, children }: ProviderProps) => (
  <I18nProvider {...i18n}>{children}</I18nProvider>
);
