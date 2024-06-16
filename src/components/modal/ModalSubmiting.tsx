import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import { Stack } from '@mui/material';
import Button from '@mui/material/Button';
import { useTranslations } from 'next-intl';

export function ModalSubmiting() {
  const t = useTranslations('index');
  const {
    open: visibleModalSubmiting,
    handleOpen: openModalSubmiting,
    handleClose: closeModalSubmiting,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalSubmiting}>Submiting</Button>
      <AppModal
        open={visibleModalSubmiting}
        width={341}
        onClose={closeModalSubmiting}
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
            <b>{t('title')}</b>
          </div>
          <div>{t('label_wait')}</div>
        </Stack>
      </AppModal>
    </div>
  );
}
