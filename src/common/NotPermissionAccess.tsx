'use client';

import { NavigationLink } from '@/components/NavigationLink';
import { Button, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
export const NotPermissionAccess = () => {
  const t = useTranslations('index');
  return (
    <Stack
      sx={{ height: '100vh', width: '80vw', margin: '0 auto' }}
      direction='column'
      alignItems='center'
      justifyContent='center'
      gap={2}
    >
      <Typography variant='h4' fontSize={28}>
        {t('not_permission_access')}
      </Typography>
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
            mt: 3,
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
};
