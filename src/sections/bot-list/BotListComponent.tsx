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
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import {
  Hidden,
  LinearProgress,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { BotListByStatistic } from './BotListByPerformanceStatistics';
import { BotListMobileHeader } from './BotListMobileHeader';
import { BotListTopWrap } from './BotListTopWrap';
import { Sort } from '@/dto/common.dto';

const TextTitle = styled(Typography)(({ theme }) => ({
  marginBottom: 24,

  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 4,
  } as SxProps,
})) as typeof Typography;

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
    orderBy: searchParamsSortBy ? searchParamsSortBy : BotSort.topReturns,
  });

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitle variant='h3' component='h1'>
            {t('title')}
          </TextTitle>
          <AppGrid container spacing={2.5}>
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
