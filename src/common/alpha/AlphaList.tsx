'use client';

import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import {
  GetAlphaPStatisticsSort,
  GetAlphaStatus,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { getUserTabSlice } from '@/redux/slices/user-tab-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaListMobileHeader } from '@/sections/alpha-list/AlphaListMobileHeader';
import { AlphaListTopWrap } from '@/sections/alpha-list/AlphaListTopWrap';
import { Hidden, LinearProgress } from '@mui/material';
import { useEffect } from 'react';
import { CardAlphaGridShare } from './CardAlphaGrid';
import { useSearchParams } from 'next/navigation';

export const AlphaListShare = () => {
  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const { userAlphaBtn } = useAppSelector(getUserTabSlice);
  const searchParams = useSearchParams();
  const search = searchParams?.get('subtab1');
  const { handleChangePage, handleChangeSort, formik, handleFilter } =
    useFetchAlphaList({
      creatorId: myProfile?.id,
      status: GetAlphaStatus.PENDING,
    });
  useEffect(() => {
    const isOwnerFilter = userAlphaBtn == IUserAlphaBtn.ONWED_ALPHA;
    if (
      userAlphaBtn !== IUserAlphaBtn.ONWED_ALPHA ||
      (search !== IUserAlphaBtn.ONWED_ALPHA && search != null)
    ) {
      handleFilter({
        ...paramsGetAlphaMarketplace,
        ownerId: isOwnerFilter ? myProfile?.id : undefined,
        creatorId: isOwnerFilter ? undefined : myProfile?.id,
      });
    }
  }, [userAlphaBtn]);

  return (
    <AppGrid container spacing={2.5}>
      <Hidden smUp>
        <AlphaListMobileHeader
          formik={formik}
          sortValue={
            paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
          }
          statusAlpha={
            paramsGetAlphaMarketplace.status || GetAlphaStatus.PENDING
          }
          handleFilterStatus={handleFilter}
          totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
          callBackSortSelect={handleChangeSort}
        />
      </Hidden>
      <Hidden smDown>
        <AppGrid sm={3}>
          <FormSearchAlphas formik={formik} />
        </AppGrid>
      </Hidden>
      {search !== IUserAlphaBtn.ONWED_ALPHA && (
        <AppGrid xs={12} sm={9}>
          <Hidden smDown>
            <AlphaListTopWrap
              sortValue={
                paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
              }
              statusAlpha={
                paramsGetAlphaMarketplace.status || GetAlphaStatus.PENDING
              }
              handleFilterStatus={handleFilter}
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
      )}
    </AppGrid>
  );
};
