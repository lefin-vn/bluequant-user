'use client';

import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { AlphaListMobileHeader } from '@/sections/alpha-list/AlphaListMobileHeader';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useFetchAlphaList } from '@/hooks/UseFetchAlphaList';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import { Hidden, LinearProgress } from '@mui/material';
import { CardAlphaGridShare } from './CardAlphaGrid';

export const AlphaListShare = () => {
  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);

  const { handleChangePage, handleChangeSort, formik } = useFetchAlphaList({});

  return (
    <AppGrid container spacing={2.5}>
      <Hidden smUp>
        <AlphaListMobileHeader
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>
      <Hidden smDown>
        <AppGrid sm={3}>
          <FormSearchAlphas formik={formik} />
        </AppGrid>
      </Hidden>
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
        <CardAlphaGridShare applyDefault alphas={alphaMarketplace?.data} />
        {!!alphaMarketplace?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={alphaMarketplace.meta.pageCount}
            page={alphaMarketplace.meta.page + 1}
          />
        )}
      </AppGrid>
    </AppGrid>
  );
};
