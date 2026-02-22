'use client';

import Link from 'next/link';

import { I18nText } from '@/components/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/utils/constants';
import { useI18n } from '@/utils/context/i18n';

const RegisterPage = () => {
  const i18n = useI18n();

  return (
    <Card className='w-100 p-10'>
      <h1 className='text-xl font-medium'>
        <I18nText path='page.register.header.title' />
      </h1>
      <form className='flex flex-col gap-5'>
        <Input placeholder={i18n.formatMessage({ id: 'page.register.input.email.placeholder' })} />
        <Input
          placeholder={i18n.formatMessage({ id: 'page.register.input.username.placeholder' })}
        />
        <Input
          placeholder={i18n.formatMessage({ id: 'page.register.input.password.placeholder' })}
        />
        <Input
          placeholder={i18n.formatMessage({
            id: 'page.register.input.confirmPassword.placeholder'
          })}
        />
      </form>
      <Button className='mt-5 w-full' size='lg' type='submit'>
        <I18nText path='page.register.button.createAccount' />
      </Button>
      <Link className='text-muted-foreground text-center text-sm' href={ROUTES.LOGIN}>
        <I18nText path='page.login.footer.alreadyHaveAnAccount' />
      </Link>
    </Card>
  );
};

export default RegisterPage;
