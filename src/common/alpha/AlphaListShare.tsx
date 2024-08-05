'use client';

import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaListMobileHeader } from '@/sections/alpha-list/AlphaListMobileHeader';
import {
  AlphaListTopWrap,
  IAlphaListTopWarp,
} from '@/sections/alpha-list/AlphaListTopWrap';
import { Hidden, LinearProgress } from '@mui/material';
import { CardAlphaGridShare } from './CardAlphaGrid';

export const AlphaListShare = ({
  params = {},
  tab,
  isOnProfile,
}: {
  params?: GetAlphaListDto;
  tab?: string;
  isOnProfile?: boolean;
}) => {
  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const { wallet } = useAppSelector(getWalletSlice);

  const { handleChangePage, handleChangeSort, formik, handleChangeStatus } =
    useFetchAlphaList(
      wallet
        ? {
            ...params,
            requesterId:
              myProfile?.id || Number(localStorage.getItem('userId')),
          }
        : params
    );

  const alphaListHeaderProps: IAlphaListTopWarp = {
    sortValue: paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort,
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
          />
        </Hidden>
        {loadingGetAlphaPStatsList && (
          <LinearProgress sx={{ marginBottom: 2 }} />
        )}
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
