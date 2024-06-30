'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import {
  GetAlphaPStatisticsSort,
  GetAlphaStatus,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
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
import { useEffect } from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { AlphaListBreadCrumbsNav } from './AlphaListBreadCrumbsNav';
import { AlphaListMobileHeader } from './AlphaListMobileHeader';
import { AlphaListToggle } from './AlphaListToggle';
import { AlphaListTopWrap } from './AlphaListTopWrap';

const TextTitle = styled(Typography)(({ theme }) => ({
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 4,
  } as SxProps,
})) as typeof Typography;

export const AlphaListComponent = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const t = useTranslations('index');

  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);

  const { handleChangePage, handleChangeSort, formik, handleFilter } =
    useFetchAlphaList({
      status: GetAlphaStatus.APPROVE,
    });
  const searchParams = useSearchParams();
  const searchParamsSortBy = searchParams?.get('sortBy');

  useEffect(() => {
    if (searchParamsSortBy) {
      handleChangeSort(searchParamsSortBy as GetAlphaPStatisticsSort);
      // router.replace('/bot');
    }
  }, [searchParamsSortBy]);
  return (
    <DefaultLayout>
      <AlphaListBreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitle variant='h3' component='h1'>
            {t('alpha_list')}
          </TextTitle>
          <AlphaListToggle
            sx={{ mb: 2, width: ' calc(25% - 10px)' }}
            handleFilter={handleFilter}
          />
          <AppGrid container spacing={2.5}>
            {isSmDown ? (
              <AlphaListMobileHeader
                formik={formik}
                sortValue={
                  paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                }
                totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                callBackSortSelect={handleChangeSort}
              />
            ) : (
              <AppGrid sm={3}>
                <FormSearchAlphas formik={formik} />
              </AppGrid>
            )}
            <AppGrid xs={12} sm={9}>
              <Hidden smDown>
                <AlphaListTopWrap
                  sortValue={
                    paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                  }
                  totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                  enableCheckSelectAlpha={false}
                />
              </Hidden>
              {loadingGetAlphaPStatsList && (
                <LinearProgress sx={{ marginBottom: 2 }} />
              )}
              <CardAlphaGridShare
                applyDefault
                alphas={alphaMarketplace?.data}
              />
              {!!alphaMarketplace?.meta?.itemCount && (
                <AppPagination
                  callbackChangePage={handleChangePage}
                  count={alphaMarketplace.meta.pageCount}
                  page={alphaMarketplace.meta.page + 1}
                />
              )}
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
