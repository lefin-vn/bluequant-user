import { CardTopItem } from '@/components/card/Card';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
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

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormGroup } from '@/components/form/FormGroup';
import { AppGrid } from '@/components/Grid';
import { BotDetailStats } from '@/sections/bot-detail/BotDetailStats';
import { BotTemporaryAlphaCard } from '@/sections/bot-detail/BotTemporaryAlphaCard';
import { CompositionState } from '@/utils/composition';
import React from 'react';
import LazyLoad from 'react-lazyload';
import { LivePnlChart } from '@/components/chart/LivePnlChart';
import { BackTestChart } from '@/components/chart/BackTestChart';

interface ICreateBot {
  handleBack: () => void;
  handleSubmit: (value) => void;
  errorMessage: string;
  formik: any;
  alphasChecked: AlphaDto[];
  handleRunBacktest: () => void;
  isShowChart: boolean;
  stateComposition: CompositionState[];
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
  handleRunBacktest,
  isShowChart,
  stateComposition,
}: ICreateBot) => {
  const t = useTranslations('index');
  const handleCreateAlpha = () => {
    handleSubmit(formik.values);
  };

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <AppContainer
      sx={{
        pt: isSmDown ? 3 : 10,
        pb: 20,
        backgroundColor: isSmDown ? '#fff' : '',
      }}
      maxWidth='xl'
    >
      <ChildPaddingContainer>
        <Stack flexDirection={'column'}>
          <Typography component='p' variant='h3'>
            {t('submit_bot')}
          </Typography>
          <Typography
            component='div'
            variant={'title1Medium' as any}
            sx={{ fontWeight: 400 }}
          >
            {t('form')}
          </Typography>
        </Stack>
        <CardTopItem
          marginTop={4.25}
          sx={(theme) => ({
            [theme.breakpoints.down('sm')]: {
              p: 0,
              boxShadow: 'none',
            },
          })}
        >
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
                ]}
              />
              {/* <Grid item xs={6}>
                <FilterLabel component='label'>Algorithm</FilterLabel>
                <FormControl fullWidth>
                  <Select
                    value={formik.values.algorithmId}
                    onChange={(e) =>
                      formik.setFieldValue('algorithmId', e.target.value)
                    }
                  >
                    {React.Children.toArray(
                      algorithms.map((item) => (
                        <MenuItem value={item.id}>{item.name}</MenuItem>
                      ))
                    )}
                  </Select>
                </FormControl>
              </Grid> */}
            </Grid>
            {errorMessage && (
              <Alert variant='filled' severity='error' sx={{ mt: 2 }}>
                {errorMessage}
              </Alert>
            )}
            {isShowChart && (
              <Box>
                <FilterLabel>Backtest</FilterLabel>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={8}>
                    <BackTestChart />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <BotDetailStats />
                  </Grid>
                </Grid>
              </Box>
            )}
            <Box mt={3}>
              <FilterLabel>{t('alpha')}</FilterLabel>
              <AppGrid
                container
                sx={(theme) => ({
                  [theme.breakpoints.down('sm')]: { pt: 1.5 },
                })}
                spacing={1}
              >
                {React.Children.toArray(
                  alphasChecked?.map((item, index) => (
                    <AppGrid key={index} xs={12} sm={4}>
                      <LazyLoad
                        style={{ height: '100%' }}
                        height={200}
                        offset={200}
                      >
                        <BotTemporaryAlphaCard
                          alphaStatistic={item.alphaStatistic}
                          alpha={item}
                          structureVal={stateComposition[index]?.percent}
                        />
                      </LazyLoad>
                    </AppGrid>
                  ))
                )}
              </AppGrid>
            </Box>

            <Stack
              justifyContent='space-around'
              alignItems='center'
              spacing={2}
              sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                width: '100vw',
                background: '#ffffff',
                height: 60,
                px: isSmDown ? 2 : 8,
              }}
            >
              <Stack>
                <Button
                  variant='contained'
                  color='secondary'
                  onClick={handleRunBacktest}
                >
                  Run backtest
                </Button>
              </Stack>
              <Stack spacing={2} flex={1} justifyContent={'flex-end'}>
                <Button
                  variant='outlined'
                  color='primary'
                  className='custom'
                  sx={{
                    flex: '0 1 120px',
                  }}
                  onClick={handleBack}
                >
                  {t('back')}
                </Button>
                <Button
                  className='custom'
                  variant='contained'
                  sx={{
                    flex: '0 1 120px',
                  }}
                  onClick={handleCreateAlpha}
                  disabled={!isShowChart}
                >
                  {t('submit')}
                </Button>
              </Stack>
            </Stack>
          </Box>
        </CardTopItem>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
