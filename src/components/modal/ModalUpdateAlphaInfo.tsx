import { FormikInputField } from '@/components/formik/FormikInputField';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { UploadAlphaType } from '@/dto/storage-dto/storage.enum';
import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { uploadAuthAPI } from '@/request/upload.request';
import { IThemeCustom } from '@/sections/theme/theme';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  CircularProgress,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputBase,
  Stack,
  Typography,
  styled,
  TextField,
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import axios from 'axios';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { saveAs } from 'file-saver';
import { fileUtil } from '@/utils/file';
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
  [theme.breakpoints.down('sm')]: {
    marginTop: 8,
    marginBottom: 4,
  },
})) as typeof Typography;

export const ModalUpdateAlphaInfo = ({
  open,
  handleClose,
  alpha,
  setAlpha,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const t = useTranslations('index');
  const fileRefConfigAlpha = React.useRef<any>(null);
  const fileRefCodeAlpha = React.useRef<any>(null);
  const formik = useFormik<{
    name: string;
    description: string;
    price: number;
    isSelling: boolean;
    codePath: any;
    configPath: any;
  }>({
    initialValues: {
      name: alpha?.name,
      description: alpha?.description,
      price: alpha?.price,
      isSelling: alpha?.isSelling,
      codePath: alpha?.codePath,
      configPath: alpha?.configPath,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')).max(50),
      description: Yup.string()
        .required(GenerateUtil.requireMsg(t, 'description'))
        .max(200),
      price: Yup.number()
        .min(1, GenerateUtil.requireMsg(t, 'price_positive'))
        .required(GenerateUtil.requireMsg(t, 'price')),
      codePath: Yup.string().test(
        'checkCodePath ',
        t('invalid_file_type_val', { value: 'py' }),
        () => {
          const files = fileRefCodeAlpha?.current?.files;
          return fileUtil.validateTypeFile(files, ['py']);
        }
      ),
      configPath: Yup.string().test(
        'checkConfigPath',
        t('invalid_file_type_val', { value: 'xml' }),
        () => {
          const files = fileRefConfigAlpha?.current?.files;
          return fileUtil.validateTypeFile(files, ['xml']);
        }
      ),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await alphaAuthRequest.changeAlpha(alpha.id, {
          description: values.description,
          name: values.name,
          ...(!alpha?.tokenId && {
            price: values.price,
            isSelling: values.isSelling,
          }),
          ...(alpha?.status !== AlphaStatus.APPROVE && {
            codePath: values.codePath,
            configPath: values.configPath,
          }),
        });
        const res = await alphaRequest.alphaDetail(alpha.id);
        setAlpha(res);
        setLoading(false);
        handleClose();
        toast.success('Edited successfully');
      } catch (e: any) {
        setLoading(false);
        toast.error(e?.data?.message);
      }
    },
    validateOnBlur: false,
  });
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
  const handleUploadFile = (
    e: any,
    fieldType: UploadAlphaType,
    checkFileXml?: boolean
  ) => {
    const files = e.target.files;
    const formData = new FormData();
    formik.handleChange(e);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type !== 'text/xml' && checkFileXml) {
        formik.setFieldValue('isFileXml', false);
        return;
      } else {
      }
      formik.setFieldValue('isFileXml', true);
      formData.append('uploadFiles', file);
    }
    formData.append('type', fieldType);
    uploadFile.mutate({ formData, fieldName: e.target.name });
  };
  useEffect(() => {
    if (open) {
      formik.setValues({
        name: alpha?.name,
        description: alpha?.description,
        price: alpha?.price,
        isSelling: alpha?.isSelling,
        codePath: alpha?.codePath,
        configPath: alpha?.configPath,
      });
    }
  }, [open]);
  return (
    <Dialog
      open={open}
      keepMounted
      onClose={handleClose}
      aria-describedby='alert-dialog-slide-description'
      sx={{
        '& .MuiPaper-root': {
          margin: {
            xs: 2,
          },
        },
      }}
    >
      <Box
        sx={{
          p: 0.5,
          py: 0.5,
          width: { xs: '100%', sm: 510 },
          minHeight: { xs: 100, sm: 300 },
        }}
      >
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: { xs: 100, sm: 350 },
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <DialogTitle textAlign={'center'} padding={1.5}>
              <Typography variant='h5'>{t('edit_alpha')}</Typography>
            </DialogTitle>
            <DialogContent
              sx={{
                overflowY: 'auto',
                maxHeight: '100%',
                padding: {
                  xs: 1.5,
                  sm: 3,
                },
                paddingBottom: {
                  xs: 0,
                },
              }}
            >
              <DialogContentText id='alert-dialog-slide-description'>
                <Grid container>
                  <Grid item xs={12}>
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
                          <FormHelperText error id='helper-text-description'>
                            {String(formik.errors.description)}
                          </FormHelperText>
                        )}
                    </Box>
                    {!alpha?.tokenId && (
                      <>
                        <Grid item xs={12}>
                          <Box>
                            <FilterLabel component='label'>
                              {t('price')}
                              {` (USDT)`}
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
                        {/* {alpha?.status !== AlphaStatus.APPROVE && (
                          <>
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
                                    inputProps={{
                                      multiple: true,
                                      accept: '.xml',
                                    }}
                                    placeholder={GenerateUtil.placeholder(
                                      t,
                                      'post_alpha_config'
                                    )}
                                    onChange={(e) => {
                                      handleUploadFile(
                                        e,
                                        UploadAlphaType.alphaConfig,
                                        true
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
                                <Button
                                  sx={{
                                    padding: 0,
                                    fontSize: '13px',
                                    maxHeight: '25px',
                                  }}
                                  onClick={async () => {
                                    try {
                                      const response = await axios.get(
                                        GenerateUtil.url(alpha.configPath),
                                        {
                                          responseType: 'blob',
                                        }
                                      );
                                      saveAs(
                                        response.data,
                                        alpha.configPath.split('/').pop()
                                      );
                                    } catch (error) {
                                      toast.error('Failed to download file');
                                    }
                                  }}
                                >
                                  Current Alpha Config
                                </Button>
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
                                    inputProps={{
                                      multiple: true,
                                      accept: '.py',
                                    }}
                                    placeholder={GenerateUtil.placeholder(
                                      t,
                                      'post_alpha_code'
                                    )}
                                    onChange={(e) => {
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
                                    <FormHelperText
                                      error
                                      id='helper-text-codePath'
                                    >
                                      {String(formik.errors.codePath)}
                                    </FormHelperText>
                                  )}

                                <Button
                                  sx={{
                                    padding: 0,
                                    fontSize: '13px',
                                    maxHeight: '25px',
                                  }}
                                  onClick={async () => {
                                    try {
                                      const response = await axios.get(
                                        GenerateUtil.url(alpha.codePath),
                                        {
                                          responseType: 'blob',
                                        }
                                      );
                                      saveAs(
                                        response.data,
                                        alpha.codePath.split('/').pop()
                                      );
                                    } catch (error) {
                                      toast.error('Failed to download file');
                                    }
                                  }}
                                >
                                  Current Alpha Code
                                </Button>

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
                          </>
                        )} */}

                        <Grid item xs={12}>
                          <Box mt={{ xs: 0, sm: 1 }}>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={formik.values.isSelling}
                                  onChange={formik.handleChange}
                                  name='isSelling'
                                />
                              }
                              label={
                                <Typography
                                  variant='body1'
                                  fontWeight='bold'
                                  color='textPrimary'
                                >
                                  {t('is_selling')}
                                </Typography>
                              }
                            />
                          </Box>
                        </Grid>
                      </>
                    )}
                  </Grid>
                </Grid>
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Stack
                justifyContent='center'
                alignItems='center'
                spacing={2}
                width={'100%'}
              >
                <Button
                  variant='text'
                  color='primary'
                  className='custom'
                  onClick={handleClose}
                  sx={{ width: '20%' }}
                >
                  {t('cancel')}
                </Button>
                <Button
                  className='custom'
                  sx={{ width: '20%' }}
                  variant='contained'
                  onClick={() => formik.handleSubmit()}
                >
                  {t('save')}
                </Button>
              </Stack>
            </DialogActions>
          </>
        )}
      </Box>
    </Dialog>
  );
};
