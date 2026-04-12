import fetches from '@siberiacancode/fetches';

import { requestAddCredentialsInterceptor, responseFailureInterceptor } from './interceptors';

export const instance = fetches.create({
  baseURL: 'http://localhost:8000/api'
});

instance.interceptors.response.use(undefined, responseFailureInterceptor);
instance.interceptors.request.use(requestAddCredentialsInterceptor);
