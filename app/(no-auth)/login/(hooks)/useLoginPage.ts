import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';

import { postApiAuthSignin } from '../../../../generated/api';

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
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = loginForm.handleSubmit(async (data) => {
    await postApiAuthSignin({
      body: {
        email: data.email,
        password: data.password
      }
    });
  });

  return {
    form: loginForm,
    state: { loading: loginForm.formState.isLoading },
    functions: { onSubmit }
  };
};
