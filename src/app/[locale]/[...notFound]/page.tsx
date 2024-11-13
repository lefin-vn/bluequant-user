'use client';

import { NavigationLink } from '@/components/NavigationLink';
import { Button, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
export default function NotFoundPage() {
  const t = useTranslations('index');
  return (
    <Stack
      sx={{ height: '100vh' }}
      direction='column'
      alignItems='center'
      justifyContent='center'
      gap={2}
    >
      <Typography variant='h3'>Not Found</Typography>
      <NavigationLink
        href={'/'}
        style={{
          textDecoration: 'none',
          color: 'unset',
        }}
      >
        <Button
          variant='contained'
          className='custom'
          sx={{
            mt: 4,
            minWidth: '100px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <KeyboardBackspaceIcon sx={{ marginRight: '5px' }} />
          {t('back_to_home')}
        </Button>
      </NavigationLink>
    </Stack>
  );
}
