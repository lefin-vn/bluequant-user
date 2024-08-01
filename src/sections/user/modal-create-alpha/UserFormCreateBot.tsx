import { CardTopItem } from '@/components/card/Card';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Alert,
  Box,
  Button,
  Grid,
  Stack,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { IThemeCustom } from '../../theme/theme';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormGroup } from '@/components/form/FormGroup';

interface ICreateBot {
  handleBack: () => void;
  handleSubmit: (value) => void;
  errorMessage: string;
  formik: any;
  alphasChecked: AlphaPerformanceDto[];
}
const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 12,
  display: 'block',
})) as typeof Typography;

export const UserFormCreateBot = ({
  handleBack,
  handleSubmit,
  errorMessage,
  formik,
  alphasChecked,
}: ICreateBot) => {
  const t = useTranslations('index');
  const handleCreateAlpha = () => {
    handleSubmit(formik.values);
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  return (
    <AppContainer sx={{ pt: isSmDown ? 3 : 10, pb: 20 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <Stack alignItems='center' spacing={3}>
          <ArrowBackIcon className='hv' onClick={handleBack} />
          <Typography component='div' variant='h3'>
            {t('form')}
          </Typography>
        </Stack>
        <CardTopItem>
          <Box
            sx={{
              p: 0.5,
              py: 0.5,
              width: '100%',
            }}
          >
            <Grid container spacing={2}>
              <FormGroup
                formik={formik}
                formFields={[
                  {
                    name: 'name',
                    label: t('name'),
                    gridItemProps: { xs: 12, sm: 6 },
                  },
                  {
                    name: 'description',
                    label: t('description'),
                    gridItemProps: { xs: 12, sm: 6 },
                  },
                  {
                    name: 'price',
                    label: t('price'),
                    type: 'number',
                    gridItemProps: { xs: 12, sm: 6 },
                  },
                ]}
              />
            </Grid>
            <Box mt={3}>
              <FilterLabel>{t('alpha')}</FilterLabel>
              <CardAlphaGridShare
                itemProps={{ xs: 12, sm: 4 }}
                alphas={alphasChecked}
                alphaCardProps={{
                  enableCheckBox: true,
                  isChecked: true,
                  enableFollowHeart: false,
                  showBtnBuy: false,
                }}
              />
            </Box>
            {errorMessage && (
              <Alert variant='filled' severity='error' sx={{ mt: 2 }}>
                {errorMessage}
              </Alert>
            )}

            <Stack
              justifyContent='center'
              alignItems='center'
              spacing={2}
              sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100vw',
                background: '#ffffff',
                height: 60,
              }}
            >
              <Button
                variant='text'
                color='primary'
                className='custom'
                sx={{ width: '20%' }}
                onClick={handleBack}
              >
                {t('back')}
              </Button>
              <Button
                className='custom'
                sx={{ width: '20%' }}
                variant='contained'
                onClick={handleCreateAlpha}
              >
                {t('submit')}
              </Button>
            </Stack>
          </Box>
        </CardTopItem>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
