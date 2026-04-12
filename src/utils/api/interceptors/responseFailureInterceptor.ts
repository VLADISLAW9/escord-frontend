import { toast } from 'sonner';

export const responseFailureInterceptor = (error: any) => {
  if (error.response.data.success) return;

  toast.error(error.response.data.reason ?? 'An error occurred');
};
