import { SearchAlphaDto } from '@/dto/alpha-dto/alpha-dto';
import {
  ALPHA_LIST_TYPE,
  AlphaStatus,
  AlphaSort,
} from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';

export function useFetchAlphaList(
  params: SearchAlphaDto,
  apiType: ALPHA_LIST_TYPE = ALPHA_LIST_TYPE.SEARCH,
  isFirstGetData: boolean = true
) {
  const dispatch = useAppDispatch();
  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);

  const paramsDefault: SearchAlphaDto = {
    page: 0,
    take: params.take || 12,
    orderBy: AlphaSort.topReturnMonth as any,
    sortBy: Sort.DESC,
    ...params,
  };

  useEffect(() => {
    isFirstGetData && fetchAlphaList(paramsDefault, apiType, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAlphaList = (
    params: SearchAlphaDto,
    apiType = ALPHA_LIST_TYPE.SEARCH,
    filterReset = false
  ) => {
    let requestParams: SearchAlphaDto = {
      ...(!filterReset && { ...paramsGetAlphaMarketplace }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getAllAlphaStart({ params: requestParams, apiType }));
  };

  const handleFilter = (data: SearchAlphaDto) => {
    fetchAlphaList(
      {
        ...paramsGetAlphaMarketplace,
        ...data,
        page: 0,
      },
      apiType
    );
  };

  const handleResetFilter = () => {
    fetchAlphaList(
      {
        ...paramsDefault,
        orderBy: paramsGetAlphaMarketplace?.orderBy,
      },
      apiType,
      true
    );
  };

  const handleChangeSort = (orderBy: AlphaSort, sortBy?: Sort) => {
    fetchAlphaList(
      {
        orderBy,
        sortBy: sortBy || Sort.DESC,
        page: 0,
      },
      apiType
    );
  };

  const handleChangeStatus = (status: AlphaStatus) => {
    fetchAlphaList(
      {
        status,
        page: 0,
      },
      apiType
    );
  };

  const handleChangePage = (page: number) => {
    fetchAlphaList(
      {
        ...paramsGetAlphaMarketplace,
        page: page - 1,
      },
      apiType
    );
  };

  const formik = useFormik({
    initialValues: {
      alphaName: '',
      fromAum: '' as any,
      toAum: '' as any,
      // PRICE
      fromPrice: '' as any,
      toPrice: '' as any,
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
      tOneWeekFrom: '' as any,
      tOneWeekTo: '' as any,
      tOneMonthFrom: '' as any,
      tOneMonthTo: '' as any,
      tThreeMonthsFrom: '' as any,
      tThreeMonthsTo: '' as any,
      tOneYearFrom: '' as any,
      tOneYearTo: '' as any,
      // DRAWDOWN
      ddSinceDOBFrom: '' as any,
      ddSinceDOBTo: '' as any,
      ddOneWeekFrom: '' as any,
      ddOneWeekTo: '' as any,
      ddOneMonthFrom: '' as any,
      ddOneMonthTo: '' as any,
      ddThreeMonthsFrom: '' as any,
      ddThreeMonthsTo: '' as any,
      ddOneYearFrom: '' as any,
      ddOneYearTo: '' as any,
      isMinted: '' as any,
      isSelling: '' as any,
    },
    validationSchema: Yup.object({
      alphaName: Yup.string().max(50),
    }),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return {
    formik,
    handleChangePage,
    handleChangeSort,
    handleFilter,
    handleChangeStatus,
    fetchAlphaList,
  };
}
