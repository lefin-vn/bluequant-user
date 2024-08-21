import { useModalLayout } from '@/hooks/use-modal-layout';
import { useIntlRouter } from '@/navigation';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import { AppModal } from './AppModal';
import { NavigationLink } from '../NavigationLink';
import { setRedirectUrl } from '@/redux/slices/wallet-slice';

export function ModalVerifyLogin({ onClose }) {
  const { visibleModalLayout } = useModalLayout();
  const dispatch = useAppDispatch();
  const router = useIntlRouter();

  const handleLoginRedirect = () => {
    dispatch(setRedirectUrl(window.location.href));
    dispatch(
      setModalFullLayout({
        visible: false,
        modalLayout: ModalLayout.SUGGEST_LOGIN,
      })
    );
  };

  const t = useTranslations('index');

  return (
    <AppModal open={visibleModalLayout} onClose={onClose}>
      <div style={{ padding: 20 }}>
        <Typography id='modal-modal-title' variant='h5' component='h2'>
          {t('title_verify_login')}
        </Typography>
        <Typography id='modal-modal-description' sx={{ mt: 2 }}>
          {t('description_verify_login')}
        </Typography>
        <NavigationLink
          color='primary'
          className='custom'
          onClick={handleLoginRedirect}
          href={'/login'}
          // sx={{ mt: 3, width: '100px' }}
        >
          {t('login')}
        </NavigationLink>
      </div>
    </AppModal>
  );
}
