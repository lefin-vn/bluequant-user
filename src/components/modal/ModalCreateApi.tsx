import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/use-visible';
import { getApiKeySlice, getApiKeyStart } from '@/redux/slices/api-key-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { apiKeyAuthRequest } from '@/request/apiKey.request';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  FormHelperText,
  InputBase,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  styled,
  Typography,
} from '@mui/material';
import Button from '@mui/material/Button';
import { Formik } from 'formik';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { AppScroll } from '../Scroll';
import { IExchangeTYPE } from '@/dto/user-dto/user.enum';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  fontSize: 24,
  textAlign: 'center',
}));
const ApiKeyInstructionsBox = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '8px',
  padding: '16px',
  background: '#E8EEFC',
  marginTop: 24,
}));

const InstructionText = styled(Typography)(({ theme }) => ({
  fontSize: 12,
}));

const ContainsIp = styled('div')(({ theme }) => ({
  width: 165,
  background: '#FFFFFF',
  borderRadius: '6px',
  padding: '2lpx 8px ',
  marginTop: '11px',
  marginLeft: '19px',
}));

const PlaceholderEnter = styled(InputBase)(({ theme }) => ({
  borderRadius: '6px',
  color: '#9A9FA5',
  width: '100%',
  '& input': { height: 36, background: '#F4F4F4', color: '#000' },
}));

const TitleInput = styled(InputLabel)(({ theme }) => ({
  borderRadius: '6px',
  color: '#000 !important',
  width: '100%',
  fontWeight: 'bold',
  marginBottom: 6,
  marginTop: 14,
  fontSize: '14px',
}));

export function ModalCreateApi() {
  const t = useTranslations('index');
  const searchParams = useSearchParams();

  const openCreateModal = searchParams?.get('openCreate');

  const {
    open: visibleModalCreateApi,
    handleOpen: openModalCreateApi,
    handleClose: closeModalCreateApi,
  } = useVisible();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (openCreateModal) {
      openModalCreateApi();
    }
  }, []);

  return (
    <div>
      <Button
        sx={{ height: 40, fontWeight: 600 }}
        className='custom'
        variant='contained'
        onClick={openModalCreateApi}
      >
        {t('create_api')}
      </Button>
      <AppModal
        open={visibleModalCreateApi}
        onClose={closeModalCreateApi}
        sx={{ height: 'auto' }}
      >
        <AppScroll
          sx={{
            height: '100%',
            overflowY: 'auto',
            paddingRight: '10px',
            marginTop: '16px',
          }}
        >
          <Formik
            initialValues={{
              exchangeType: IExchangeTYPE.BINANCE,
              name: '',
              apiKey: '',
              secretKey: '',
              passphrase: '',
            }}
            validationSchema={Yup.object({
              name: Yup.string()
                .required(GenerateUtil.requireMsg(t, 'api_name'))
                .max(50),
              apiKey: Yup.string().required(
                GenerateUtil.requireMsg(t, 'api_key')
              ),
              secretKey: Yup.string().required(
                GenerateUtil.requireMsg(t, 'api_secret')
              ),
              passphrase: Yup.string().required(
                GenerateUtil.requireMsg(t, 'passphrase')
              ),
            })}
            onSubmit={async (values) => {
              try {
                await apiKeyAuthRequest.createApiKey(values);
                toast.success('Create api key successfully');
                dispatch(getApiKeyStart());
                closeModalCreateApi();
              } catch (error: any) {
                toast.error(error?.data.message);
              }
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <Box sx={{ height: '100%' }}>
                <TitleCreateApi>{t('create_api_key')}</TitleCreateApi>
                <ApiKeyInstructionsBox>
                  <Typography sx={{ fontSize: '18px', fontWeight: 'bold' }}>
                    {t('connect_api_keys_securely')}
                  </Typography>
                  <Stack direction={'column'} spacing={1}>
                    <InstructionText sx={{ marginTop: '8px' }}>
                      {t('create_api_key_login_suggest')}
                    </InstructionText>
                  </Stack>

                  <InstructionText sx={{ marginTop: '8px' }}>
                    {t('create_api_key_paste_suggest')}
                  </InstructionText>
                </ApiKeyInstructionsBox>
                <form onSubmit={handleSubmit}>
                  <TitleInput sx={{ marginTop: '24px' }}>
                    {t('exchange')}
                  </TitleInput>
                  <Select
                    name='exchangeType'
                    MenuProps={{
                      className: 'over-header app-select',
                    }}
                    sx={{
                      marginTop: '6px',
                    }}
                    value={values.exchangeType}
                    onChange={handleChange} // Bind to Formik's handleChange
                  >
                    <MenuItem value={IExchangeTYPE.BINANCE}>
                      <b>{t('binance')}</b>
                    </MenuItem>
                  </Select>
                  <Box>
                    <TitleInput>{t('api_name')}</TitleInput>
                    <PlaceholderEnter
                      name='name'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.name}
                      placeholder={t('enter_api_name')}
                    />
                    {touched.name && errors.name && (
                      <FormHelperText error>{errors.name}</FormHelperText>
                    )}
                  </Box>
                  <Box>
                    <TitleInput>{t('api_key')}</TitleInput>
                    <PlaceholderEnter
                      name='apiKey'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.apiKey}
                      placeholder={t('enter_api_key')}
                    />
                    {touched.apiKey && errors.apiKey && (
                      <FormHelperText error>{errors.apiKey}</FormHelperText>
                    )}
                  </Box>
                  <Box>
                    <TitleInput>{t('api_secret')}</TitleInput>
                    <PlaceholderEnter
                      name='secretKey'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.secretKey}
                      placeholder={t('enter_secret_key')}
                    />
                    {touched.secretKey && errors.secretKey && (
                      <FormHelperText error>{errors.secretKey}</FormHelperText>
                    )}
                  </Box>
                  <Box>
                    <TitleInput>{t('passphrase')}</TitleInput>
                    <PlaceholderEnter
                      name='passphrase'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.passphrase}
                      placeholder={t('enter_passphrase')}
                    />
                    {touched.passphrase && errors.passphrase && (
                      <FormHelperText error>{errors.passphrase}</FormHelperText>
                    )}
                  </Box>
                  <Stack
                    justifyContent='center'
                    alignItems='center'
                    spacing={2}
                    style={{ marginTop: 24 }}
                  >
                    <Button
                      variant='outlined'
                      onClick={closeModalCreateApi}
                      sx={{ width: '110px' }}
                    >
                      {t('cancel')}
                    </Button>
                    <Button
                      variant='contained'
                      className='custom'
                      sx={{ width: '110px' }}
                      type='submit'
                    >
                      {t('create_api')}
                    </Button>
                  </Stack>
                </form>
              </Box>
            )}
          </Formik>
        </AppScroll>
      </AppModal>
    </div>
  );
}
