import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { AppModal } from './AppModal';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { useTranslations } from 'next-intl';

export function ModalVerifyLogin({ isModalOpen, handleClose }) {
  const router = useIntlRouter();
  const handleLoginRedirect = () => {
    router.push('/login');
  };
  const t = useTranslations('index');

  return (
    <AppModal open={isModalOpen} onClose={handleClose}>
      <div style={{ padding: 20 }}>
        <Typography id='modal-modal-title' variant='h5' component='h2'>
          {t('title_verify_login')}
        </Typography>
        <Typography id='modal-modal-description' sx={{ mt: 2 }}>
          {t('description_verify_login')}
        </Typography>
        <Button
          variant='contained'
          color='primary'
          className='custom'
          onClick={handleLoginRedirect}
          sx={{ mt: 3, width: '100px' }}
        >
          {t('login')}
        </Button>
      </div>
    </AppModal>
  );
}
