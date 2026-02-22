import type { ComponentProps, ReactNode } from 'react';

import { IntlProvider } from 'react-intl';

export interface I18nProviderProps extends ComponentProps<typeof IntlProvider> {
  children: ReactNode;
  locale: Locale;
  messages: LocaleMessages;
}

export const I18nProvider = (props: I18nProviderProps) => <IntlProvider {...props} />;
