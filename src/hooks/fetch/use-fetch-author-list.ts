import { SearchAlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaStatus, AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { GetAuthorListDto } from '@/dto/user-dto/user-dto';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
import { getAuthorListStart, getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';

export function useFetchAuthorList(
  params: GetAuthorListDto,
  isFirstGetData: boolean = true
) {
  const dispatch = useAppDispatch();

  const { paramsGetAuthorList } = useAppSelector(getUserSlice);

  const paramsDefault: GetAuthorListDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    orderBy: GetUserPStatisticsSort.alphaAum,
    ...params,
  };

  useEffect(() => {
    isFirstGetData && fetchAuthorList(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAuthorList = (params: SearchAlphaDto, filterReset = false) => {
    let requestParams: GetAuthorListDto = {
      ...(!filterReset && { ...paramsGetAuthorList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getAuthorListStart(requestParams));
  };

  const handleFilter = (data: GetAuthorListDto) => {
    fetchAuthorList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchAuthorList(
      {
        ...paramsDefault,
        orderBy: paramsGetAuthorList?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: GetUserPStatisticsSort, sortBy?: Sort) => {
    fetchAuthorList({
      orderBy,
      sortBy: sortBy || Sort.DESC,
      page: 0,
    });
  };

  const handleChangeStatus = (status: AlphaStatus) => {
    fetchAuthorList({
      status,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchAuthorList({
      ...paramsGetAuthorList,
      page: page - 1,
    });
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      cAumFrom: '' as any,
      cAumTo: '' as any,

      isCreatorAlpha: true,
      isCreatorBot: true,

      // ANNUALIZED RETURN
      alphaAnnualizedReturnFrom: '' as any,
      alphaAnnualizedReturnTo: '' as any,

      botAnnualizedReturnFrom: '' as any,
      botAnnualizedReturnTo: '' as any,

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
    validationSchema: Yup.object({
      name: Yup.string().max(50),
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
  };
}
