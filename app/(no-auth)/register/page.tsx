'use client';

import Link from 'next/link';
import { Controller } from 'react-hook-form';

import { I18nText } from '@/components/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, FieldError, FieldGroup } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/utils/constants';
import { useI18n } from '@/utils/context/i18n';

import { useRegisterPage } from './(hooks)';

const RegisterPage = () => {
  const i18n = useI18n();

  const { form, functions, state } = useRegisterPage();

  return (
    <Card className='w-100 p-10'>
      <h1 className='text-xl font-medium'>
        <I18nText path='page.register.header.title' />
      </h1>
      <form className='flex flex-col gap-5' onSubmit={functions.onSubmit}>
        <FieldGroup>
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  placeholder={i18n.formatMessage({
                    id: 'page.register.input.firstName.placeholder'
                  })}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='firstName'
          />
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  placeholder={i18n.formatMessage({
                    id: 'page.register.input.lastName.placeholder'
                  })}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='lastName'
          />
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  placeholder={i18n.formatMessage({
                    id: 'page.register.input.username.placeholder'
                  })}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='username'
          />
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder={i18n.formatMessage({ id: 'page.register.input.email.placeholder' })}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='email'
          />
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  placeholder={i18n.formatMessage({
                    id: 'page.register.input.password.placeholder'
                  })}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='password'
          />
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  placeholder={i18n.formatMessage({
                    id: 'page.register.input.confirmPassword.placeholder'
                  })}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='confirmPassword'
          />
          <Button className='w-full' loading={state.loading} size='lg' type='submit'>
            <I18nText path='page.register.button.createAccount' />
          </Button>
        </FieldGroup>
      </form>
      <Link className='text-muted-foreground text-center text-sm' href={ROUTES.LOGIN}>
        <I18nText path='page.register.footer.alreadyHaveAnAccount' />
      </Link>
    </Card>
  );
};

export default RegisterPage;
