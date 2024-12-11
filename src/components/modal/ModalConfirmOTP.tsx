import { useAppDispatch } from '@/redux/store';
import { Box, Button, Grid, Stack, Typography, useTheme } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AppModal } from './AppModal';
import { ThemeMode } from '@/dto/common.dto';
import { getMyProfileStart } from '@/redux/slices/user-slice';
import { userAuthRequest } from '@/request/user.request';
import { toast } from 'react-toastify';
import OtpInput from 'react18-input-otp';
export const ModalConfirmOTP = ({
  open,
  onClose,
  closeEditProfile,
  userInfo,
}) => {
  const dispatch = useAppDispatch();
  const t = useTranslations('index');
  const theme = useTheme();
  const [otp, setOtp] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isResend, setIsResend] = useState<boolean>(false);

  const borderColor =
    theme.palette.mode === ThemeMode.DARK
      ? theme.palette.grey[200]
      : theme.palette.grey[300];

  const resendCode = async () => {
    try {
      setIsSubmitting(true);
      setIsResend(true);
      await userAuthRequest.sendMailOtp({ type: 'VERIFY_EMAIL' });
    } catch (err: any) {
      console.log(err);
      toast.error(err?.data?.message);
    }
    setIsSubmitting(false);
    setIsResend(false);
  };

  const confirmCode = async () => {
    setIsSubmitting(true);
    try {
      await userAuthRequest.verifyOtp({ type: 'VERIFY_EMAIL', code: otp });
      dispatch(getMyProfileStart());
      onClose();
      closeEditProfile();
      toast.success('Email verification successful');
    } catch (err: any) {
      console.log(err);
      toast.error(err?.data?.message);
    }
    setIsSubmitting(false);
  };

  return (
    <AppModal open={open} onClose={onClose} width={450}>
      <Box>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Stack spacing={1} justifyContent='center'>
              <Typography sx={{ fontSize: '24px', fontWeight: 600 }}>
                {t('enter_verification_code')}
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack spacing={1} justifyContent='center'>
              <Typography fontSize='14px'>
                {t('we_send_email_code_to')}
                <b>{userInfo?.email}</b>
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Grid container spacing={3} justifyContent='center'>
              <Grid item xs={8}>
                <OtpInput
                  value={otp}
                  onChange={(otp: string) => setOtp(otp)}
                  numInputs={6}
                  containerStyle={{ justifyContent: 'space-between' }}
                  inputStyle={{
                    width: '100%',
                    margin: '8px',
                    padding: '10px',
                    border: `1px solid ${borderColor}`,
                    borderRadius: 4,
                    ':hover': {
                      borderColor: theme.palette.primary.main,
                    },
                  }}
                  focusStyle={{
                    outline: 'none',
                    // boxShadow: theme.customShadows.primary,
                    border: `1px solid ${theme.palette.primary.main}`,
                  }}
                />
              </Grid>

              <Grid item xs={8}>
                <Button
                  disabled={isSubmitting}
                  onClick={confirmCode}
                  disableElevation
                  fullWidth
                  size='large'
                  type='submit'
                  variant='contained'
                  className='custom'
                >
                  {t('confirm')}
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Stack
                  direction='row'
                  justifyContent='space-between'
                  alignItems='center'
                >
                  <Typography fontSize='12px'>
                    {t('did_not_receive_email')}
                  </Typography>
                  <Button
                    sx={{ minWidth: 100 }}
                    onClick={resendCode}
                    disabled={isSubmitting || isResend}
                  >
                    {t(isResend ? 'resend_code_done' : 'resend_code')}
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </AppModal>
  );
};
