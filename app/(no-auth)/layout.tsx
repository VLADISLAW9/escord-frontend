import type { ReactNode } from 'react';

interface NoAuthLayoutProps {
  children: ReactNode;
}

const NoAuthLayout = ({ children }: NoAuthLayoutProps) => (
  <div className='flex min-h-screen items-center justify-center'>{children}</div>
);

export default NoAuthLayout;
