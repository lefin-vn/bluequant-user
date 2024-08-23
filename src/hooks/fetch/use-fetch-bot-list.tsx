import { GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { getBotPStatsStart, getBotSlice } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';

export function useFetchBotList(
  params?: GetBotPStatisticsDto,
  isFirstGetData: boolean = true
) {
  const dispatch = useAppDispatch();
  const { paramsGetBotPStatsList } = useAppSelector(getBotSlice);

  useEffect(() => {
    isFirstGetData &&
      fetchBotList(
        {
          page: 0,
          take: 12,
          orderBy: '' as any,
          sortBy: Sort.DESC,
          ...params,
        },
        true
      );
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchBotList = (params: GetBotPStatisticsDto, filterReset = false) => {
    let requestParams: GetBotPStatisticsDto = {
      ...(!filterReset && { ...paramsGetBotPStatsList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getBotPStatsStart(requestParams));
  };

  const handleFilter = (data: GetBotPStatisticsDto) => {
    fetchBotList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchBotList(
      {
        orderBy: paramsGetBotPStatsList?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: GetBotPStatisticsSort) => {
    fetchBotList({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchBotList({
      ...paramsGetBotPStatsList,
      page: page - 1,
    });
  };

  const formik = useFormik({
    initialValues: {
      botName: '',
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
      // DRAWDOWN
      ddSinceDOBFrom: '' as any,
      ddSinceDOBTo: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return { formik, handleChangePage, handleChangeSort, fetchBotList };
}
