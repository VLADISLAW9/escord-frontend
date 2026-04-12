import type { RequestConfig } from '@siberiacancode/fetches';

export const requestAddCredentialsInterceptor = (config: RequestConfig) => {
  config.credentials = 'include';
  return config;
};
