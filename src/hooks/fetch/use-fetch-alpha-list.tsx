import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { getAllAlphaStart, getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';

export function useFetchAlphaList(
  params: GetAlphaListDto,
  isFirstGetData: boolean = true
) {
  const dispatch = useAppDispatch();

  const { paramsGetAlphaMarketplace } = useAppSelector(getAlphaSlice);

  const paramsDefault: GetAlphaListDto = {
    page: 0,
    take: params.take || 12,
    orderBy: GetAlphaPStatisticsSort.topReturns as any,
    sortBy: Sort.DESC,
    ...params,
  };

  useEffect(() => {
    isFirstGetData && fetchAlphaList(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAlphaList = (params: GetAlphaListDto, filterReset = false) => {
    let requestParams: GetAlphaListDto = {
      ...(!filterReset && { ...paramsGetAlphaMarketplace }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getAllAlphaStart(requestParams));
  };

  const handleFilter = (data: GetAlphaListDto) => {
    fetchAlphaList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchAlphaList(
      {
        ...paramsDefault,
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

  const handleChangeStatus = (status: AlphaStatus) => {
    fetchAlphaList({
      status,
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
      isMinted: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return {
    formik,
    handleChangePage,
    handleChangeSort,
    handleFilter,
    handleChangeStatus,
  };
}
