import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/use-visible';
import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import { useTranslations } from 'next-intl';

export function ModalSubmitting() {
  const t = useTranslations('index');
  const {
    open: visibleModalSubmitting,
    handleOpen: openModalSubmitting,
    handleClose: closeModalSubmitting,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalSubmitting}>{t('submitting')}</Button>
      <AppModal
        open={visibleModalSubmitting}
        width={341}
        onClose={closeModalSubmitting}
      >
        <Stack
          direction={'column'}
          justifyContent={'center'}
          spacing={2}
          alignItems={'center'}
        >
          <img
            style={{ height: '65px', width: '65px' }}
            src='/images/background/login-back-ground8.png'
            alt=''
          />
          <div style={{ fontSize: '24px' }}>
            <b>{t('submitting')}...</b>
          </div>
          <div>{t('wait_a_second')}</div>
        </Stack>
      </AppModal>
    </div>
  );
}
