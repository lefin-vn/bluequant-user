import { AppModal } from '@/components/modal/AppModal';
import { Stack, styled } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const Images1 = styled('img')(({ theme }) => ({
  marginLeft: 133.5,
}));
export function ModalAlphaSuccessfully({
  open,
  handleClose,
  title,
}: {
  open: boolean;
  handleClose: () => void;
  title: string;
}) {
  const t = useTranslations('index');
  return (
    <div>
      <AppModal open={open} width={395} onClose={handleClose}>
        <Stack
          direction={'column'}
          justifyContent={'center'}
          spacing={1}
          alignItems={'center'}
        >
          <Images1
            src='images/background/login-back-ground6.png'
            alt=''
          ></Images1>
          <Typography
            id='title'
            variant='h5'
            component='h1'
            style={{ fontSize: 24 }}
          >
            {title}
          </Typography>
          <Stack
            direction={'column'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Typography style={{ fontSize: '14px' }}>
              {t('your_request_has_sent')}
            </Typography>
            <Typography style={{ fontSize: '14px' }}>
              {t('as_soon_as_notify')}
            </Typography>
          </Stack>
        </Stack>
      </AppModal>
    </div>
  );
}
