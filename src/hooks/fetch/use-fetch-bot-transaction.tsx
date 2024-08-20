import { GetBotTransactionDto } from '@/dto/bot-dto/bot-dto';
import { Sort } from '@/dto/common.dto';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useEffect } from 'react';

export const useFetchBotTransaction = (
  params: GetBotTransactionDto,
  isFirstGetData: boolean = true
) => {
  const dispatch = useAppDispatch();
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);

  const paramsDefault: GetBotTransactionDto = {
    page: 0,
    take: params.take || 12,
    orderBy: 'createdAt' as any,
    sortBy: Sort.DESC,
    ...params,
  };

  const fetchBotTransaction = async (
    params: GetBotTransactionDto,
    filterReset = false
  ) => {
    let requestParams: GetBotTransactionDto = {
      ...(!filterReset && { ...paramsGetBotTransaction }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);

    dispatch(getBotTransactionStart(requestParams));
  };

  useEffect(() => {
    isFirstGetData && fetchBotTransaction(paramsDefault);
  }, []);

  const handleResetFilter = () => {
    fetchBotTransaction(
      {
        ...paramsDefault,
        orderBy: paramsGetBotTransaction?.orderBy,
      },
      true
    );
  };

  const handleFilter = (data: GetBotTransactionDto) => {
    fetchBotTransaction({
      ...data,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchBotTransaction({
      ...paramsGetBotTransaction,
      page: page - 1,
    });
  };

  return {
    handleResetFilter,
    handleFilter,
    handleChangePage,
  };
};
