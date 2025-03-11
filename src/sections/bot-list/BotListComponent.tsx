'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchBots } from '@/components/form/FormSearchBot';
import { BotSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import {
  Hidden,
  LinearProgress,
  Step,
  StepConnector,
  stepConnectorClasses,
  StepIconProps,
  StepLabel,
  Stepper,
  styled,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { TextTitleListPage } from '../alpha-list/AlphaMarketplacesComponent';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BotListByStatistic } from './BotListByPerformanceStatistics';
import { BotListMobileHeader } from './BotListMobileHeader';
import { BotListTopWrap } from './BotListTopWrap';

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage: 'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: '#eaeaf0',
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
}));

const ColorMainSteps = styled('div')(({ theme }) => ({
  backgroundColor: '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...theme.applyStyles('dark', {
    backgroundColor: theme.palette.grey[700],
  }),
  backgroundImage: 'linear-gradient(to right, #00B9FF, #0045DB, #0033C7)',
}));

export const BotListComponent = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');
  const { botList, loadingGetBotList, paramsGetBotList } =
    useAppSelector(getBotSlice);
  const searchParams = useSearchParams();
  const searchParamsSortBy = searchParams?.get('sortBy');
  const { handleChangePage, handleChangeSort, formik } = useFetchBotList({
    take: 12,
    isApproved: true,
    orderBy: searchParamsSortBy ? searchParamsSortBy : BotSort.topReturnMonth,
  });

  function StepIconComponent(props: StepIconProps) {
    return (
      <ColorMainSteps
        sx={{
          fontWeight: 600,
          fontSize: '28px',
        }}
      >
        {String(props.icon)}
      </ColorMainSteps>
    );
  }

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 5, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitleListPage
            variant='h3'
            component='h1'
            textAlign={'center'}
            marginBottom={'8px !important'}
          >
            {t('three_simple_steps')}
          </TextTitleListPage>

          <Stepper
            alternativeLabel
            activeStep={3}
            sx={{ mt: 1.5 }}
            connector={<ColorlibConnector />}
          >
            <Step>
              <StepLabel StepIconComponent={StepIconComponent}>
                {t('choose_a_bot')}{' '}
              </StepLabel>
            </Step>
            <Step>
              <StepLabel StepIconComponent={StepIconComponent}>
                {t('decide_bot')}
              </StepLabel>
            </Step>
            <Step>
              <StepLabel StepIconComponent={StepIconComponent}>
                {t('provide_binance_api_keys')} <br />
                <span style={{ fontWeight: 'bold', color: '#f85d5d' }}>
                  {t('let_the_bot')}
                </span>
              </StepLabel>
            </Step>
          </Stepper>

          <AppGrid container spacing={2.5} mt={isSmDown ? 1 : 3}>
            {isSmDown ? (
              <BotListMobileHeader
                orderBy={paramsGetBotList.orderBy as BotSort}
                sortBy={paramsGetBotList.sortBy as Sort}
                totalBot={botList?.meta?.itemCount || 0}
                callBackSortSelect={handleChangeSort}
                formik={formik}
              />
            ) : (
              <AppGrid sm={3}>
                <FormSearchBots formik={formik} />
              </AppGrid>
            )}

            <AppGrid xs={12} sm={9}>
              <Hidden smDown>
                <BotListTopWrap
                  orderBy={paramsGetBotList.orderBy as BotSort}
                  sortBy={paramsGetBotList.sortBy as Sort}
                  totalBot={botList?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                />
              </Hidden>
              {loadingGetBotList && <LinearProgress sx={{ marginBottom: 2 }} />}
              <BotListByStatistic bots={botList.data} />
              {!!botList?.meta?.itemCount && (
                <AppPagination
                  callbackChangePage={handleChangePage}
                  count={botList.meta.pageCount}
                  page={botList.meta.page + 1}
                />
              )}
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
