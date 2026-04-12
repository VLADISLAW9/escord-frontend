import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import z from 'zod';

import { postAuthSignup } from '@/generated/api';
import { ROUTES } from '@/utils/constants';

const RegisterFormSchema = z
  .object({
    firstName: z.string().min(1, {
      message: 'Field is required'
    }),
    username: z.string().min(1, {
      message: 'Field is required'
    }),
    lastName: z.string().min(1, {
      message: 'Field is required'
    }),
    email: z
      .email({
        message: 'Invalid email address'
      })
      .min(1, {
        message: 'Field is required'
      }),
    confirmPassword: z.string().min(1, {
      message: 'Field is required'
    }),
    password: z.string().min(1, {
      message: 'Field is required'
    })
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword']
  });

type RegisterFormValues = z.infer<typeof RegisterFormSchema>;

export const useRegisterPage = () => {
  const router = useRouter();

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      username: '',
      confirmPassword: ''
    }
  });

  const onSubmit = registerForm.handleSubmit(async (data) => {
    const postAuthSignupResponse = await postAuthSignup({
      body: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        username: data.username,
        confirmPassword: data.password
      }
    });

    if (!postAuthSignupResponse.data.success) return;

    router.push(ROUTES.MAIN);
  });

  return {
    form: registerForm,
    state: { loading: registerForm.formState.isLoading },
    functions: { onSubmit }
  };
};
