import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import { Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const Images1 = styled('img')(({ theme }) => ({
  marginLeft: 133.5,
}));
export function ModalBuyAlphaSuccessfully({
  open,
  handleClose,
}: {
  open: boolean;
  handleClose: () => void;
}) {
  const t = useTranslations('index');
  // const {
  //   open: visibleModalBuyAlphaSuccessfully,
  //   handleOpen: openModalBuyAlphaSuccessfully,
  //   handleClose: closeModalBuyAlphaSuccessfully,
  // } = useVisible();
  return (
    <div>
      {/* <Button onClick={openModalBuyAlphaSuccessfully}>
        Buy Alpha Successfully
      </Button> */}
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
            {t('title')}
          </Typography>
          <Stack
            direction={'column'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            {' '}
            <Typography style={{ fontSize: '14px' }}>
              {t('label_your_request')}
            </Typography>
            <Typography style={{ fontSize: '14px' }}>
              {t('label_as_soon')}
            </Typography>
          </Stack>
        </Stack>
      </AppModal>
    </div>
  );
}
