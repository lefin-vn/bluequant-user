import { FormikInputField } from '@/components/formik/FormikInputField';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaStatus } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';

import { createAlpha, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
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
import { useEffect } from 'react';
import * as Yup from 'yup';

const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

export const ModalUpdateAlphaInfo = ({ open, handleClose, alpha, setData }) => {
  console.log(alpha?.isForSale);
  const t = useTranslations('index');

  const formik = useFormik<{
    name: string;
    description: string;
    price: number;
    isForSale: boolean;
  }>({
    initialValues: {
      name: alpha?.name,
      description: alpha?.description,
      price: alpha?.alphaPerformance?.currentPrice,
      isForSale: alpha?.isForSale,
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
      await alphaAuthRequest.changeAlpha(alpha.id, {
        description: values.description,
        name: values.name,
        price: values.price,
        isForSale: values.isForSale,
      });
      const res = await alphaRequest.alphaDetail(alpha.id);
      setData(res);
      handleClose();
    },
    validateOnBlur: false,
  });

  useEffect(() => {
    console.log();

    if (open) {
      formik.setValues({
        name: alpha?.name,
        description: alpha?.description,
        price: alpha?.alphaPerformance?.currentPrice,
        isForSale: alpha?.isForSale,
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
      <Box sx={{ p: 0.5, py: 0.5, width: 510, minHeight: 350 }}>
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
                      placeholder={GenerateUtil.placeholder(t, 'description')}
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                  {formik.touched.description && formik.errors.description && (
                    <FormHelperText error id='helper-text-description'>
                      {String(formik.errors.description)}
                    </FormHelperText>
                  )}
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box>
                  <FilterLabel component='label'>{t('price')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='price'
                      type='number'
                      placeholder={GenerateUtil.placeholder(t, 'price')}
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
              {alpha.status === AlphaStatus.APPROVE && (
                <Grid item xs={12}>
                  <Box mt={2}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={formik.values.isForSale}
                          onChange={formik.handleChange}
                          name='isForSale'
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
              )}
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
      </Box>
    </Dialog>
  );
};
