'use client';

import type { ToasterProps } from 'sonner';

import {
  IconAlertOctagon,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconLoader
} from '@tabler/icons-react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      icons={{
        success: <IconCircleCheck className='size-4' />,
        info: <IconInfoCircle className='size-4' />,
        warning: <IconAlertTriangle className='size-4' />,
        error: <IconAlertOctagon className='size-4' />,
        loading: <IconLoader className='size-4 animate-spin' />
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)'
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: 'cn-toast'
        }
      }}
      className='toaster group'
      theme={theme as ToasterProps['theme']}
      {...props}
    />
  );
};

export { Toaster };
