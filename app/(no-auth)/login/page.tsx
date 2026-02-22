'use client';

import { IconBrandGoogle } from '@tabler/icons-react';
import Link from 'next/link';

import { I18nText } from '@/components/i18n';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ROUTES } from '@/utils/constants';
import { useI18n } from '@/utils/context/i18n';

const LoginPage = () => {
  const i18n = useI18n();

  return (
    <Card className='w-100 p-10'>
      <h1 className='text-xl font-medium'>
        <I18nText path='page.login.header.title' />
      </h1>
      <form className='flex flex-col gap-5'>
        <Input placeholder='Username or E-mail' />
        <Input placeholder={i18n.formatMessage({ id: 'page.login.input.password.placeholder' })} />
        <Button className='w-full' size='lg' type='submit'>
          <I18nText path='page.login.button.continue' />
        </Button>
      </form>
      <span className='text-muted-foreground text-center'>Or</span>
      <Button className='w-full' size='lg' type='submit' variant='outline'>
        <IconBrandGoogle />
        <I18nText path='page.login.button.continueWithGoogle' />
      </Button>
      <Link className='text-muted-foreground mt-5 text-center text-sm' href={ROUTES.REGISTER}>
        <I18nText path='page.login.footer.notAnAccount' />
      </Link>
    </Card>
  );
};

export default LoginPage;
