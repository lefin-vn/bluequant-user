import { FormikInputField } from '@/components/formik/FormikInputField';
import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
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

export const ModalUpdateAlphaInfo = ({
  open,
  handleClose,
  alpha,
  setAlpha,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const t = useTranslations('index');
  console.log(alpha);
  const formik = useFormik<{
    name: string;
    description: string;
    price: number;
    isSelling: boolean;
  }>({
    initialValues: {
      name: alpha?.name,
      description: alpha?.description,
      price: alpha?.price,
      isSelling: alpha?.isSelling,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')),
      description: Yup.string().required(
        GenerateUtil.requireMsg(t, 'description')
      ),
      price: Yup.number()
        .min(1, GenerateUtil.requireMsg(t, 'price_positive'))
        .required(GenerateUtil.requireMsg(t, 'price')),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        await alphaAuthRequest.changeAlpha(alpha.id, {
          description: values.description,
          name: values.name,
          ...(!alpha.tokenId && {
            price: values.price,
            isSelling: values.isSelling,
          }),
        });
        const res = await alphaRequest.alphaDetail(alpha.id);
        setAlpha(res);
        setLoading(false);
        handleClose();
      } catch (e: any) {
        setLoading(false);
        toast.error(e?.data?.message);
      }
    },
    validateOnBlur: false,
  });

  useEffect(() => {
    if (open) {
      formik.setValues({
        name: alpha?.name,
        description: alpha?.description,
        price: alpha?.price,
        isSelling: alpha?.isSelling,
      });
    }
  }, [open]);
  return (
    <Dialog
      open={open}
      keepMounted
      onClose={handleClose}
      aria-describedby='alert-dialog-slide-description'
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
            <DialogTitle textAlign={'center'}>
              <Typography variant='h5'>{t('edit_alpha')}</Typography>
            </DialogTitle>
            <DialogContent
              sx={{
                overflowY: 'auto',
                maxHeight: '400px',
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
                    {!alpha.tokenId && (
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

                        <Grid item xs={12}>
                          <Box mt={2}>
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
                                  {t('push_for_sale')}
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
