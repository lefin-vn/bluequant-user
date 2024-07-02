import {
  GetAlphaPStatisticsDto,
  GetAlphaPStatisticsSort,
  GetAlphaStatus,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { Sort } from '@/dto/common.dto';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';
import { useSearchParams } from 'next/navigation';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { getUserTabSlice } from '@/redux/slices/user-tab-slice';

export function useFetchAlphaList({
  take,
  status,
  creatorId,
  ownerId,
}: {
  take?: number;
  status?: GetAlphaStatus;
  creatorId?: number;
  ownerId?: number;
}) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const search = searchParams?.get('subtab1');
  const { userAlphaBtn } = useAppSelector(getUserTabSlice);

  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);

  useEffect(() => {
    if (search !== IUserAlphaBtn.ONWED_ALPHA) {
      fetchAlphaList({
        page: 0,
        take: take || 12,
        orderBy: GetAlphaPStatisticsSort.topReturns as any,
        sortBy: Sort.DESC,
        status: status,
        creatorId: creatorId,
        ownerId: ownerId,
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAlphaList = (
    params: GetAlphaPStatisticsDto,
    filterReset = false
  ) => {
    let requestParams: GetAlphaPStatisticsDto = {
      ...(!filterReset && { ...paramsGetAlphaMarketplace }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getAllAlphaStart(requestParams));
  };

  const handleFilter = (data: GetAlphaPStatisticsDto) => {
    fetchAlphaList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchAlphaList(
      {
        orderBy: paramsGetAlphaMarketplace?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: GetAlphaPStatisticsSort) => {
    fetchAlphaList({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchAlphaList({
      ...paramsGetAlphaMarketplace,
      page: page - 1,
    });
  };

  const formik = useFormik({
    initialValues: {
      alphaName: '',
      cAumFrom: '' as any,
      cAumTo: '' as any,
      // PRICE
      cPriceFrom: '' as any,
      cPriceTo: '' as any,
      // SINCE_DOB
      sinceDOBFrom: '' as any,
      sinceDOBTo: '' as any,
      // RETURN
      rSinceDOBFrom: '' as any,
      rSinceDOBTo: '' as any,
      rOneWeekFrom: '' as any,
      rOneWeekTo: '' as any,
      rOneMonthFrom: '' as any,
      rOneMonthTo: '' as any,
      rThreeMonthsFrom: '' as any,
      rThreeMonthsTo: '' as any,
      rOneYearFrom: '' as any,
      rOneYearTo: '' as any,
      // SHARPE
      sSinceDOBFrom: '' as any,
      sSinceDOBTo: '' as any,
      sOneWeekFrom: '' as any,
      sOneWeekTo: '' as any,
      sOneMonthFrom: '' as any,
      sOneMonthTo: '' as any,
      sThreeMonthsFrom: '' as any,
      sThreeMonthsTo: '' as any,
      sOneYearFrom: '' as any,
      sOneYearTo: '' as any,
      // TURN_OVER
      tSinceDOBFrom: '' as any,
      tSinceDOBTo: '' as any,
      // DRAWDOWN
      ddSinceDOBFrom: '' as any,
      ddSinceDOBTo: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return { formik, handleChangePage, handleChangeSort, handleFilter };
}
