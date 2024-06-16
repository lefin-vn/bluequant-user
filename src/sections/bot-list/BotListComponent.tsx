'use client';

import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import { useFetchBotList } from '@/hooks/UseFetchBotList';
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
import { Fragment, useEffect } from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { BotListBreadCrumbsNav } from './BotListBreadCrumbsNav';
import { BotListByPStatistics } from './BotListByPerformanceStatistics';
import { BotListMobileHeader } from './BotListMobileHeader';
import { BotListTopWrap } from './BotListTopWrap';
import { useRouter, useSearchParams } from 'next/navigation';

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
  const { botPStatsList, loadingGetBotPStatsList, paramsGetBotPStatsList } =
    useAppSelector(getBotSlice);
  const { handleChangePage, handleChangeSort, formik } = useFetchBotList({});

  const searchParams = useSearchParams();
  const router = useRouter();
  const searchParamsSortBy = searchParams?.get('sortBy');

  useEffect(() => {
    if (searchParamsSortBy) {
      handleChangeSort(searchParamsSortBy as GetBotPStatisticsSort);
      // router.replace('/bot');
    }
  }, [searchParamsSortBy]);

  return (
    <DefaultLayout>
      <BotListBreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitle variant='h3' component='h1'>
            {t('title')}
          </TextTitle>
          <AppGrid container spacing={2.5}>
            {isSmDown ? (
              <BotListMobileHeader
                sortValue={
                  paramsGetBotPStatsList.orderBy as GetBotPStatisticsSort
                }
                totalBot={botPStatsList?.meta?.itemCount || 0}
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
                  sortValue={
                    paramsGetBotPStatsList.orderBy as GetBotPStatisticsSort
                  }
                  totalBot={botPStatsList?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                />
              </Hidden>
              {loadingGetBotPStatsList && (
                <LinearProgress sx={{ marginBottom: 2 }} />
              )}
              <BotListByPStatistics data={botPStatsList} />
              {!!botPStatsList?.meta?.itemCount && (
                <AppPagination
                  callbackChangePage={handleChangePage}
                  count={botPStatsList.meta.pageCount}
                  page={botPStatsList.meta.page + 1}
                />
              )}
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
