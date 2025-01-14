import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppModal } from '@/components/modal/AppModal';
import { getMyProfileStart } from '@/redux/slices/user-slice';
import { useAppDispatch } from '@/redux/store';
import { userAuthRequest } from '@/request/user.request';
import { IThemeCustom, theme } from '@/sections/theme/theme';
import { useSearchParams } from 'next/navigation';
import { GenerateUtil } from '@/utils/generate';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import DoneIcon from '@mui/icons-material/Done';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  DialogActions,
  DialogContentText,
  DialogTitle,
  FormHelperText,
  InputBase,
  Stack,
  TextField,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;
export const ModalEditProfile = ({
  open,
  onOpen,
  onClose,
  openVerifyEmail,
  userInfo,
}) => {
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const t = useTranslations('index');
  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));
  const cleanText = (text) => text.trimEnd();

  const handleUpdateProfile = async (data) => {
    try {
      setIsLoading(true);
      await userAuthRequest.updateMyProfile({
        ...data,
        bio: cleanText(data.bio),
      });
      await dispatch(getMyProfileStart());
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'user_information'));
      onClose();
      setIsLoading(false);
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      facebookUrl: '',
      xUrl: '',
      instagramUrl: '',
      linkedinUrl: '',
      bio: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')).max(50),
      bio: Yup.string().max(200),
      facebookUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/www\.facebook\.com\/.*$/, 'Invalid Facebook URL.'),
      linkedinUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/www\.linkedin\.com\/.*$/, 'Invalid LinkedIn URL.'),
      xUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/x\.com\/.*$/, 'Invalid X URL. '),
      instagramUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(
          /^https:\/\/www\.instagram\.com\/.*$/,
          'Invalid Instagram URL. '
        ),
      email: Yup.string()
        .email('Invalid email format')
        .max(150, 'Email must be at most 150 characters'),
    }),
    onSubmit: handleUpdateProfile,
  });
  useEffect(() => {
    for (const [key, value] of Object.entries(userInfo)) {
      if (!!value) {
        formik.setFieldValue(key, value);
      }
    }
    errorMessage && setErrorMessage('');
  }, [open]);
  return (
    <AppModal open={open} onClose={onClose} sx={{ padding: '20px 0 20px 7px' }}>
      {isLoading ? (
        <Stack
          justifyContent='center'
          alignItems='center'
          height='100%'
          minHeight={220}
        >
          <CircularProgress />
        </Stack>
      ) : (
        <>
          <DialogTitle
            textAlign={'center'}
            sx={{
              py: 0,
            }}
          >
            <Typography variant='h5'>{t('edit_profile')}</Typography>
          </DialogTitle>
          <Box
            sx={{
              width: isSmDown ? '100%' : '100%',
              minHeight: 220,
            }}
            className='main-modal-content'
          >
            <Box padding={1}>
              <DialogContentText id='alert-dialog-slide-description'>
                <Box>
                  <FilterLabel component='label'>{t('name')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='name'
                      type='text'
                      placeholder={GenerateUtil.placeholder(t, 'name')}
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.name && formik.errors.name && (
                    <FormHelperText error id='helper-text-name'>
                      {String(formik.errors.name)}
                    </FormHelperText>
                  )}
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('bio')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='bio'
                      type='text'
                      placeholder={GenerateUtil.placeholder(t, 'bio')}
                      formik={formik}
                      inputField={TextField}
                      multiline={true}
                      rows={2}
                      variant='standard'
                      InputProps={{
                        disableUnderline: true,
                      }}
                    />
                  </Stack>
                  {formik.touched.bio && formik.errors.bio && (
                    <FormHelperText error id='helper-text-name'>
                      {String(formik.errors.bio)}
                    </FormHelperText>
                  )}
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('email')}</FilterLabel>
                  <Stack spacing={1} sx={{ position: 'relative' }}>
                    <FormikInputField
                      name='email'
                      type='text'
                      disabled={userInfo?.isEmailVerify}
                      placeholder={GenerateUtil.placeholder(t, 'email')}
                      formik={formik}
                      inputField={TextField}
                      InputProps={
                        userInfo.email && {
                          endAdornment: !userInfo?.isEmailVerify ? (
                            <CustomTooltip title={t('email_not_verify')}>
                              <WarningAmberOutlinedIcon
                                color='warning'
                                sx={{ cursor: 'pointer' }}
                                onClick={openVerifyEmail}
                              />
                            </CustomTooltip>
                          ) : (
                            <CustomTooltip title={t('verified_email')}>
                              <DoneIcon
                                sx={{ cursor: 'pointer', color: '#0000ffa8' }}
                              />
                            </CustomTooltip>
                          ),
                        }
                      }
                      sx={{
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#E2E8F0 !important',
                        },
                        '&:not(.Mui-focused) .MuiOutlinedInput-notchedOutline':
                          {
                            borderColor: '#E2E8F0 !important',
                          },
                        '& .MuiInputBase-input': {
                          border: 'solid 1px transparent',
                          padding: '1px 1px 1px 12px !important',
                        },
                        '& .MuiInputBase-root': {
                          background: '#F4F4F4',
                          borderRadius: '8px',
                        },
                      }}
                    />
                  </Stack>
                  {formik.touched.email && formik.errors.email && (
                    <FormHelperText error id='helper-text-email'>
                      {String(formik.errors.email)}
                    </FormHelperText>
                  )}
                </Box>
                {!userInfo.email && (
                  <Box mt={1}>
                    <Alert
                      severity='info'
                      sx={{ padding: '0 10px', fontSize: '13px' }}
                    >
                      {t('enter_email_notifications')}
                    </Alert>
                  </Box>
                )}

                <Box>
                  <FilterLabel component='label'>{t('facebook')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='facebookUrl'
                      type='text'
                      placeholder={
                        GenerateUtil.placeholder(t, 'facebook') + 'link'
                      }
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.facebookUrl && formik.errors.facebookUrl && (
                    <FormHelperText
                      error
                      id='helper-text-name'
                      sx={{ color: 'red !important' }}
                    >
                      {String(formik.errors.facebookUrl)}
                    </FormHelperText>
                  )}
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('linkedin')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='linkedinUrl'
                      type='text'
                      placeholder={
                        GenerateUtil.placeholder(t, 'linkedin') + 'link'
                      }
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.linkedinUrl && formik.errors.linkedinUrl && (
                    <FormHelperText
                      error
                      id='helper-text-name'
                      sx={{ color: 'red !important' }}
                    >
                      {String(formik.errors.linkedinUrl)}
                    </FormHelperText>
                  )}
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('instagram')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='instagramUrl'
                      type='text'
                      placeholder={
                        GenerateUtil.placeholder(t, 'instagram') + 'link'
                      }
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.instagramUrl &&
                    formik.errors.instagramUrl && (
                      <FormHelperText
                        error
                        id='helper-text-name'
                        sx={{ color: 'red !important' }}
                      >
                        {String(formik.errors.instagramUrl)}
                      </FormHelperText>
                    )}
                </Box>
                <Box>
                  <FilterLabel component='label'>{t('x')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='xUrl'
                      type='text'
                      placeholder={GenerateUtil.placeholder(t, 'x') + 'link'}
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.xUrl && formik.errors.xUrl && (
                    <FormHelperText
                      error
                      id='helper-text-name'
                      sx={{ color: 'red !important' }}
                    >
                      {String(formik.errors.xUrl)}
                    </FormHelperText>
                  )}
                </Box>
              </DialogContentText>
            </Box>
          </Box>
          <DialogActions
            sx={{
              pb: 0,
            }}
          >
            <Stack
              justifyContent='center'
              alignItems='center'
              spacing={2}
              width={'100%'}
            >
              <Button
                variant='text'
                onClick={onClose}
                sx={{ width: '30%' }}
                className='custom'
              >
                {t('cancel')}
              </Button>
              <Button
                className='custom'
                sx={{ width: '30%' }}
                variant='contained'
                onClick={() => formik.handleSubmit()}
              >
                {t('confirm')}
              </Button>
            </Stack>
          </DialogActions>
        </>
      )}
    </AppModal>
  );
};
