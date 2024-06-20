import { FormikInputField } from '@/components/formik/FormikInputField';
import { useVisible } from '@/hooks/UseVisible';
import { createAlpha, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormHelperText,
  Grid,
  InputBase,
  Stack,
  TextField,
  Typography,
  styled,
  SxProps,
  Theme,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { IThemeCustom } from '../theme/theme';
import { useFormik } from 'formik';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';

interface ICreateAlpha {
  open: boolean;
  handleClose: () => void;
}
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

export const CreateAlphaFC = ({ open, handleClose }: ICreateAlpha) => {
  const t = useTranslations('index');
  const { loadingGetAlphaPStatsList } = useAppSelector(getAlphaSlice);
  const dispatch = useDispatch();
  const handleCreateAlpha = () => {
    formik.handleSubmit();
  };
  const handleUpdateProfile = (data: AlphaDto) => {
    console.log('data', data);
    // dispatch(createAlpha(data));
  };

  const formik = useFormik<AlphaDto>({
    initialValues: {
      name: '',
      description: '',
      price: 0,
      codeContentAlpha: undefined,
      configAlpha: undefined,
    },
    validationSchema: Yup.object({
      name: Yup.string().required(t('required')),
      description: Yup.string().required(t('required')),
      price: Yup.string().required(t('required')),
      codeContentAlpha: Yup.string().required(t('required')),
      configAlpha: Yup.string().required(t('required')),
    }),
    onSubmit: handleUpdateProfile,
    validateOnBlur: false,
  });

  return (
    <>
      <Dialog
        open={open}
        keepMounted
        onClose={handleClose}
        aria-describedby='alert-dialog-slide-description'
      >
        <Box sx={{ p: 0.5, py: 0.5, minWidth: 450, minHeight: 200 }}>
          <DialogTitle textAlign={'center'}>
            <Typography variant='h5'>{t('create_alpha')}</Typography>
          </DialogTitle>
          {loadingGetAlphaPStatsList ? (
            <Stack justifyContent='center' alignItems='center' height='100%'>
              <CircularProgress />
            </Stack>
          ) : (
            <>
              <DialogContent
                sx={{
                  overflowY: 'scroll',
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
                            placeholder={t('enter_your_name')}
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
                          {t('description_field')}
                        </FilterLabel>
                        <Stack spacing={1}>
                          <FormikInputField
                            name='description'
                            type='text'
                            placeholder={t('price_alpha')}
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
                            placeholder={t('alpha_price')}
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
                          <FormikInputField
                            name='configAlpha'
                            type='file'
                            placeholder={t('post_alpha_config')}
                            formik={formik}
                            inputField={InputBase}
                            sx={{
                              '& .mui-qihrse-MuiInputBase-input': {
                                paddingY: '7px !important',
                                height: 'auto',
                              },
                            }}
                          />
                        </Stack>
                        {formik.touched.configAlpha &&
                          formik.errors.configAlpha && (
                            <FormHelperText error id='helper-text-configAlpha'>
                              {String(formik.errors.configAlpha)}
                            </FormHelperText>
                          )}
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Box>
                        <FilterLabel component='label'>
                          {t('alpha_content')}
                        </FilterLabel>
                        <Stack spacing={1}>
                          <FormikInputField
                            name='codeContentAlpha'
                            type='file'
                            placeholder={t('post_alpha_content')}
                            formik={formik}
                            inputField={InputBase}
                            sx={{
                              '& .mui-qihrse-MuiInputBase-input': {
                                paddingY: '7px !important',
                                height: 'auto',
                              },
                            }}
                          />
                        </Stack>
                        {formik.touched.codeContentAlpha &&
                          formik.errors.codeContentAlpha && (
                            <FormHelperText
                              error
                              id='helper-text-codeContentAlpha'
                            >
                              {String(formik.errors.codeContentAlpha)}
                            </FormHelperText>
                          )}
                        {/* {errorMessage && (
                      <Alert variant='filled' severity='error' sx={{ mt: 2 }}>
                        {errorMessage}
                      </Alert>
                    )} */}
                      </Box>
                    </Grid>
                  </Grid>
                </DialogContentText>
              </DialogContent>
            </>
          )}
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
                sx={{ width: '30%' }}
              >
                {t('cancel')}
              </Button>
              <Button
                className='custom'
                sx={{ width: '30%' }}
                variant='contained'
                onClick={handleCreateAlpha}
              >
                {t('create')}
              </Button>
            </Stack>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
};
