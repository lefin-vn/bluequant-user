import { userAuthRequest } from '@/request/user.request';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { AppModal } from './AppModal';

export const ModalVerifyEmail = ({ open, onClose, openConfirm, userInfo }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const confirmEmailOtp = async () => {
    try {
      setIsLoading(true);
      await userAuthRequest.sendMailOtp({ type: 'VERIFY_EMAIL' });
      openConfirm();
      onClose();
    } catch (err: any) {
      console.log(err);
      toast.error(err?.data?.message);
    }
    setIsLoading(false);
  };

  return (
    <AppModal
      open={open}
      onClose={onClose}
      width={350}
      sx={{ width: isSmDown ? '80%' : '100%' }}
    >
      <Box>
        {isLoading ? (
          <Stack
            direction='row'
            justifyContent='center'
            alignItems='center'
            sx={{ width: '100%', height: 200 }}
          >
            <CircularProgress color='info' />
          </Stack>
        ) : (
          <Box>
            <Typography
              variant='h5'
              component='h1'
              mb={1.5}
              sx={{ textAlign: 'center' }}
            >
              {t('title_verify_email')}
            </Typography>
            <Typography mb={1.5} sx={{ textAlign: 'center' }}>
              {`Email: ${userInfo?.email}`}
            </Typography>
            <Stack justifyContent='center' alignItems='center' mb={1.5}>
              <Button
                onClick={confirmEmailOtp}
                variant='contained'
                className='custom'
                startIcon={<MailOutlineIcon />}
              >
                {t('confirm_email_otp')}
              </Button>
            </Stack>
          </Box>
        )}
      </Box>
    </AppModal>
  );
};
