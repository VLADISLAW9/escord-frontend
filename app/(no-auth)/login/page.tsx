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

import { useLoginPage } from './(hooks)';

const LoginPage = () => {
  const i18n = useI18n();

  const { form, functions, state } = useLoginPage();

  return (
    <Card className='w-100 p-10'>
      <h1 className='text-xl font-medium'>
        <I18nText path='page.login.header.title' />
      </h1>
      <form className='flex flex-col gap-5' onSubmit={functions.onSubmit}>
        <FieldGroup>
          <Controller
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  placeholder={i18n.formatMessage({ id: 'page.login.input.email.placeholder' })}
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
                  aria-invalid={fieldState.invalid}
                  placeholder={i18n.formatMessage({ id: 'page.login.input.password.placeholder' })}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
            control={form.control}
            name='password'
          />
          <Button className='w-full' loading={state.loading} size='lg' type='submit'>
            <I18nText path='page.login.button.continue' />
          </Button>
        </FieldGroup>
      </form>
      <Link className='text-muted-foreground text-center text-sm' href={ROUTES.REGISTER}>
        <I18nText path='page.login.footer.notAnAccount' />
      </Link>
    </Card>
  );
};

export default LoginPage;
