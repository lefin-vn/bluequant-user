import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import { Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { AppSvgIcon } from '../icon/SvgIcon';
import { IconCloseRedSvg } from '../svgs/IconCloseRed';

const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 110,
}));
const ButtonTryAgain = styled(Button)(({ theme }) => ({
  width: 110,
}));

export function ModalSubmitRequestFailed() {
  const t = useTranslations('index');
  const {
    open: visibleModalSubmitRequestFailed,
    handleOpen: openModalSubmitRequestFailed,
    handleClose: closeModalSubmitRequestFailed,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalSubmitRequestFailed}>
        Submit Request Failed
      </Button>
      <AppModal
        open={visibleModalSubmitRequestFailed}
        width={395}
        onClose={closeModalSubmitRequestFailed}
      >
        <Stack
          direction={'column'}
          justifyContent={'center'}
          spacing={1}
          alignItems={'center'}
        >
          <AppSvgIcon width={65} height={65} icon={<IconCloseRedSvg />} />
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
              {t('label_looks')}
            </Typography>
            <Typography style={{ fontSize: '14px' }}>
              {t('label_your_network')}
            </Typography>
          </Stack>
        </Stack>
        <Stack
          justifyContent={'center'}
          spacing={2}
          style={{ marginTop: '24px' }}
        >
          <ButtonCancel onClick={closeModalSubmitRequestFailed}>
            {t('btn_cancel')}
          </ButtonCancel>
          <ButtonTryAgain
            className='custom'
            variant='contained'
            onClick={openModalSubmitRequestFailed}
          >
            {t('btn_try')}
          </ButtonTryAgain>
        </Stack>
      </AppModal>
    </div>
  );
}
