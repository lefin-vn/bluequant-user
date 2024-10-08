import { GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { getBotListStart, getBotSlice } from '@/redux/slices/bot-slice';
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
  const { paramsGetBotList } = useAppSelector(getBotSlice);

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
      ...(!filterReset && { ...paramsGetBotList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getBotListStart(requestParams));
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
        orderBy: paramsGetBotList?.orderBy,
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
      ...paramsGetBotList,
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
    validationSchema: Yup.object({
      botName: Yup.string().max(50, 'Max length is 50 characters'),
    }),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return { formik, handleChangePage, handleChangeSort, fetchBotList };
}
