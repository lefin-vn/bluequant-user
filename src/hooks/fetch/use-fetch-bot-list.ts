import { SearchBotDto } from '@/dto/bot-dto/bot-dto';
import { BotSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { getBotListStart, getBotSlice } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import * as Yup from 'yup';

export function useFetchBotList(
  params?: SearchBotDto,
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

  const fetchBotList = (params: SearchBotDto, filterReset = false) => {
    let requestParams: SearchBotDto = {
      ...(!filterReset && { ...paramsGetBotList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getBotListStart(requestParams));
  };

  const handleFilter = (data: SearchBotDto) => {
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

  const handleChangeSort = (orderBy: BotSort, sortBy?: Sort) => {
    fetchBotList({
      orderBy,
      sortBy: sortBy || Sort.DESC,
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
    },
    validationSchema: Yup.object({
      botName: Yup.string().max(50, 'Max length is 50 characters'),
    }),
    onSubmit: handleFilter,
    onReset: handleResetFilter,
  });

  return { formik, handleChangePage, handleChangeSort, fetchBotList };
}
