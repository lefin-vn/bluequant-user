'use client';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { UploadAlphaType } from '@/dto/storage-dto/storage.enum';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import { alphaAuthRequest } from '@/request/alpha.request';
import { uploadAuthAPI } from '@/request/upload.request';
import { GenerateUtil } from '@/utils/generate';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormHelperText,
  Grid,
  InputBase,
  Stack,
  TextField,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useFormik } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { useIntlRouter } from '@/navigation';
import { ALPHA_LIST_TYPE } from '@/dto/alpha-dto/alpha.enum';
import React from 'react';
import { fileUtil } from '@/utils/file';
import { IThemeCustom, theme } from '../theme/theme';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';

interface ICreateAlpha {
  open: boolean;
  handleClose: () => void;
  url?: string;
}
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

export const CreateAlphaComponent = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('index');
  const router = useIntlRouter();
  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);
  const dispatch = useDispatch();
  const handleCreateAlpha = () => {
    formik.handleSubmit();
  };
  const handleUpdateProfile = async (data: AlphaDto) => {
    const postData = { ...data };
    try {
      setIsLoading(true);
      const alphaDetailInfo = await alphaAuthRequest.create(postData);
      await dispatch(
        getAllAlphaStart({
          params: paramsGetAlphaMarketplace,
          apiType: ALPHA_LIST_TYPE.SEARCH,
        })
      );
      toast.success(GenerateUtil.CreateSuccessMsg(t, 'alpha'));
      setIsLoading(false);
      router.push(`/alpha/${alphaDetailInfo?.slug}_${alphaDetailInfo?.id}`);
    } catch (error: any) {
      setErrorMessage(error.data.message);
      setIsLoading(false);
    }
  };

  const uploadFile = useMutation({
    mutationFn: ({
      formData,
      fieldName,
    }: {
      formData: FormData;
      fieldName: string;
    }) => uploadAuthAPI.file(formData),
    onSuccess: (data, { fieldName }) => {
      if (data) {
        formik.setFieldValue(fieldName, data);
      }
    },
  });
  const fileRefConfigAlpha = React.useRef<any>(null);
  const fileRefCodeAlpha = React.useRef<any>(null);

  const formik = useFormik<AlphaDto>({
    initialValues: {
      name: '',
      description: '',
      price: 0,
      codePath: undefined,
      configPath: undefined,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')).max(50),
      description: Yup.string()
        .required(GenerateUtil.requireMsg(t, 'description'))
        .max(200),
      price: Yup.string().required(GenerateUtil.requireMsg(t, 'price')).min(0),
      codePath: Yup.string()
        .required(GenerateUtil.requireMsg(t, 'alpha_code'))
        .test(
          'checkCodePath ',
          t('invalid_file_type_val', { value: 'py' }),
          () => {
            const files = fileRefCodeAlpha?.current?.files;
            return fileUtil.validateTypeFile(files, ['py']);
          }
        ),
      configPath: Yup.string()
        .required(GenerateUtil.requireMsg(t, 'alpha_config'))
        .test(
          'checkConfigPath',
          t('invalid_file_type_val', { value: 'xml' }),
          () => {
            const files = fileRefConfigAlpha?.current?.files;
            return fileUtil.validateTypeFile(files, ['xml']);
          }
        ),
    }),
    onSubmit: handleUpdateProfile,
    validateOnBlur: false,
  });
  const handleUploadFile = (e: any, fieldType: UploadAlphaType) => {
    const files = e.target.files;
    const formData = new FormData();
    formik.handleChange(e);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      formData.append('uploadFiles', file);
    }
    formData.append('type', fieldType);
    uploadFile.mutate({ formData, fieldName: e.target.name });
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  return (
    <DefaultLayout background={isSmDown ? '#ffffff' : ''}>
      <BreadCrumbsNav />
      <AppContainer
        maxWidth='xl'
        sx={{ mt: '40px', [`${theme.breakpoints.down('sm')}`]: { padding: 0 } }}
      >
        <ChildPaddingContainer>
          <Stack alignItems='center' justifyContent='center'>
            <Box
              sx={{
                // p: 0.5,
                // py: 0.5,
                width: isSmDown ? '100%' : 650,
                minHeight: 350,
                background: '#ffffff',
                mt: '20px',
                mb: '30px',
                borderRadius: '8px',
                paddingX: isSmDown ? 0 : 2,
              }}
            >
              <DialogTitle textAlign={'center'}>
                <Typography variant='h5'>{t('create_new_alpha')}</Typography>
              </DialogTitle>
              {isLoading ? (
                <Stack
                  justifyContent='center'
                  alignItems='center'
                  height='100%'
                  minHeight={350}
                >
                  <CircularProgress />
                </Stack>
              ) : (
                <>
                  <DialogContent
                    sx={{
                      [`${theme.breakpoints.down('sm')}`]: {
                        px: 2,
                      },
                    }}
                  >
                    <DialogContentText id='alert-dialog-slide-description'>
                      <Grid container>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('name')}
                            </FilterLabel>
                            <Stack spacing={1}>
                              <FormikInputField
                                name='name'
                                type='text'
                                placeholder={GenerateUtil.placeholder(
                                  t,
                                  'name'
                                )}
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
                        </Grid>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('description')}
                            </FilterLabel>
                            <Stack spacing={1}>
                              <FormikInputField
                                name='description'
                                type='text'
                                placeholder={GenerateUtil.placeholder(
                                  t,
                                  'description'
                                )}
                                formik={formik}
                                inputField={InputBase}
                              />
                            </Stack>
                            {formik.touched.description &&
                              formik.errors.description && (
                                <FormHelperText
                                  error
                                  id='helper-text-description'
                                >
                                  {String(formik.errors.description)}
                                </FormHelperText>
                              )}
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('price')}
                            </FilterLabel>
                            <Stack spacing={1}>
                              <FormikInputField
                                name='price'
                                type='number'
                                placeholder={GenerateUtil.placeholder(
                                  t,
                                  'price'
                                )}
                                formik={formik}
                                inputField={InputBase}
                              />
                            </Stack>
                            {formik.touched.price && formik.errors.price && (
                              <FormHelperText error id='helper-text-price'>
                                {String(formik.errors.price)}
                              </FormHelperText>
                            )}
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('alpha_config')}
                            </FilterLabel>
                            <Stack spacing={1}>
                              <TextField
                                inputRef={fileRefConfigAlpha}
                                name='configPath'
                                type='file'
                                inputProps={{ multiple: true, accept: '.xml' }}
                                placeholder={GenerateUtil.placeholder(
                                  t,
                                  'post_alpha_config'
                                )}
                                onChange={(e) => {
                                  handleUploadFile(
                                    e,
                                    UploadAlphaType.alphaConfig
                                  );
                                }}
                                fullWidth
                                error={
                                  !!(
                                    formik.touched.configPath &&
                                    formik.errors.configPath
                                  )
                                }
                                sx={{
                                  '& .MuiOutlinedInput-input': {
                                    paddingY: '7px !important',
                                    height: 'auto',
                                    backgroundColor: 'white',
                                  },
                                }}
                              />
                            </Stack>
                            {formik.touched.configPath &&
                              formik.errors.configPath && (
                                <FormHelperText
                                  error
                                  id='helper-text-configPath'
                                >
                                  {String(formik.errors.configPath)}
                                </FormHelperText>
                              )}
                          </Box>
                        </Grid>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('alpha_code')}
                            </FilterLabel>
                            <Stack spacing={1}>
                              <TextField
                                inputRef={fileRefCodeAlpha}
                                name='codePath'
                                type='file'
                                inputProps={{ multiple: true, accept: '.py' }}
                                placeholder={GenerateUtil.placeholder(
                                  t,
                                  'post_alpha_code'
                                )}
                                onChange={(e) => {
                                  formik.handleChange(e);
                                  handleUploadFile(
                                    e,
                                    UploadAlphaType.alphaCode
                                  );
                                }}
                                fullWidth
                                sx={{
                                  '& .MuiOutlinedInput-input': {
                                    paddingY: '7px !important',
                                    height: 'auto',
                                    backgroundColor: 'white',
                                  },
                                }}
                              />
                            </Stack>
                            {formik.touched.codePath &&
                              formik.errors.codePath && (
                                <FormHelperText error id='helper-text-codePath'>
                                  {String(formik.errors.codePath)}
                                </FormHelperText>
                              )}
                            {errorMessage && (
                              <Alert
                                variant='filled'
                                severity='error'
                                sx={{ mt: 2 }}
                              >
                                {errorMessage}
                              </Alert>
                            )}
                          </Box>
                        </Grid>
                      </Grid>
                    </DialogContentText>
                  </DialogContent>
                  <DialogActions>
                    <Stack
                      justifyContent='center'
                      alignItems='center'
                      width={'100%'}
                      mb={2}
                    >
                      <Button
                        className='custom'
                        sx={{ width: '100px' }}
                        variant='contained'
                        onClick={handleCreateAlpha}
                      >
                        {t('submit')}
                      </Button>
                    </Stack>
                  </DialogActions>
                </>
              )}
            </Box>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
