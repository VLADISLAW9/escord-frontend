import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import z from 'zod';

import { postAuthSignin } from '@/generated/api';
import { ROUTES } from '@/utils/constants';

const LoginFormSchema = z.object({
  email: z
    .email({
      message: 'Invalid email address'
    })
    .min(1, {
      message: 'Field is required'
    }),
  password: z.string().min(1, {
    message: 'Field is required'
  })
});

type LoginFormValues = z.infer<typeof LoginFormSchema>;

export const useLoginPage = () => {
  const router = useRouter();

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = loginForm.handleSubmit(async (data) => {
    const postAuthSigninResponse = await postAuthSignin({
      body: {
        email: data.email,
        password: data.password
      }
    });

    if (!postAuthSigninResponse.data.success) return;

    router.push(ROUTES.MAIN);
  });

  return {
    form: loginForm,
    state: { loading: loginForm.formState.isLoading },
    functions: { onSubmit }
  };
};
