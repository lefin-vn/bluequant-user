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
  Alert,
  Hidden,
  LinearProgress,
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
const ContentSimpleSteps = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.body1,
  // color: theme.palette.primary.main,
  textAlign: 'center',
  fontSize: 18,
  [theme.breakpoints.down('sm')]: {
    fontSize: 14,
  },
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
          <Alert
            severity='info'
            variant='filled'
            sx={{
              width: 'fit-content',
              margin: '0 auto',
              alignItems: 'center',
            }}
          >
            <ContentSimpleSteps>
              {t('choose_a_bot')} <br />
              {t('decide_bot')} <br />
              {t('provide_binance_api_keys')} <br />
              <span style={{ fontWeight: 'bold', color: '#f85d5d' }}>
                {t('let_the_bot')}
              </span>
            </ContentSimpleSteps>
          </Alert>

          <AppGrid container spacing={2.5} mt={3}>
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
