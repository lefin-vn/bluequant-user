'use client';

import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { SearchAlphaDto } from '@/dto/alpha-dto/alpha-dto';
import {
  ALPHA_LIST_TYPE,
  AlphaSort,
  AlphaStatus,
} from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaListMobileHeader } from '@/sections/alpha-list/AlphaListMobileHeader';
import {
  AlphaListTopWrap,
  IAlphaListTopWarp,
} from '@/sections/alpha-list/AlphaListTopWrap';
import { Hidden, LinearProgress } from '@mui/material';
import { CardAlphaGridShare } from './CardAlphaGrid';
import { Sort } from '@/dto/common.dto';

export const AlphaListShare = ({
  params = {},
  isOnProfile,
  apiType = ALPHA_LIST_TYPE.SEARCH,
  enableFilterStatus = true,
}: {
  params?: SearchAlphaDto;
  isOnProfile?: boolean;
  apiType?: ALPHA_LIST_TYPE;
  enableFilterStatus?: boolean;
}) => {
  const { alphaMarketplace, loadingGetAlphaList, paramsGetAlphaMarketplace } =
    useAppSelector(getAlphaSlice);

  const { handleChangePage, handleChangeSort, formik, handleChangeStatus } =
    useFetchAlphaList(params, apiType);

  const alphaListHeaderProps: IAlphaListTopWarp = {
    orderBy: paramsGetAlphaMarketplace.orderBy as AlphaSort,
    sortBy: paramsGetAlphaMarketplace.sortBy as Sort,
    statusAlpha:
      paramsGetAlphaMarketplace.status || params.status || AlphaStatus.ALL,
    totalAlpha: alphaMarketplace?.meta?.itemCount || 0,
    callBackSortSelect: handleChangeSort,
    callbackChangeStatus: handleChangeStatus,
  };

  return (
    <AppGrid container spacing={2.5}>
      <Hidden smUp>
        <AlphaListMobileHeader {...alphaListHeaderProps} formik={formik} />
      </Hidden>
      <Hidden smDown>
        <AppGrid sm={3}>
          <FormSearchAlphas formik={formik} isOnProfile={isOnProfile} />
        </AppGrid>
      </Hidden>
      <AppGrid xs={12} sm={9}>
        <Hidden smDown>
          <AlphaListTopWrap
            {...alphaListHeaderProps}
            enableCheckSelectAlpha={false}
            enableFilterStatus={enableFilterStatus}
          />
        </Hidden>
        {loadingGetAlphaList && <LinearProgress sx={{ marginBottom: 2 }} />}
        <CardAlphaGridShare
          applyDefault
          alphas={alphaMarketplace?.data}
          isOnProfile={isOnProfile}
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
  );
};
