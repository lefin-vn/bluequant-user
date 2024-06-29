import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/use-visible';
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
        {t('submit_request_failed')}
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
            {t('submit_request_failed')}
          </Typography>
          <Stack
            direction={'column'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Typography style={{ fontSize: '14px' }}>
              {t('looks_like_there_description')}
            </Typography>
            <Typography style={{ fontSize: '14px' }}>
              {t('your_network_connection_description')}
            </Typography>
          </Stack>
        </Stack>
        <Stack
          justifyContent={'center'}
          spacing={2}
          style={{ marginTop: '24px' }}
        >
          <ButtonCancel onClick={closeModalSubmitRequestFailed}>
            {t('cancel')}
          </ButtonCancel>
          <ButtonTryAgain
            className='custom'
            variant='contained'
            onClick={openModalSubmitRequestFailed}
          >
            {t('try_again')}
          </ButtonTryAgain>
        </Stack>
      </AppModal>
    </div>
  );
}
