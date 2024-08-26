import { GetTransactionsDto } from '@/dto/transaction-dto/transaction-dto';
import {
  getTransactionSlice,
  getTransactionsStart,
} from '@/redux/slices/transaction-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useEffect } from 'react';
import { Sort } from '@/dto/common.dto';
import { FilterUtils } from '@/utils/filter';

export const useFetchTransaction = (params: GetTransactionsDto) => {
  const dispatch = useAppDispatch();
  const { paramsGetTransactions } = useAppSelector(getTransactionSlice);

  const paramsDefault: GetTransactionsDto = {
    page: 0,
    take: params.take || 12,
    orderBy: paramsGetTransactions?.orderBy || 'createdAt',
    sortBy: Sort.DESC,
    type: '',
    ...params,
  };

  useEffect(() => {
    fetchTransaction(paramsDefault);
  }, []);

  const fetchTransaction = async (
    params: GetTransactionsDto,
    filterReset = false
  ) => {
    let requestParams: GetTransactionsDto = {
      ...(!filterReset && { ...paramsGetTransactions }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    console.log(requestParams);
    dispatch(getTransactionsStart(requestParams));
  };

  const handleFilter = (data: GetTransactionsDto) => {
    fetchTransaction({ ...paramsDefault, ...data, page: 0 });
  };
  const handleChangePage = (page: number) => {
    fetchTransaction({
      ...paramsGetTransactions,
      page: page - 1,
    });
  };
  const handleResetFilter = () => {
    fetchTransaction(
      {
        ...paramsDefault,
        orderBy: paramsGetTransactions?.orderBy,
      },
      true
    );
  };
  return { handleFilter, handleChangePage, handleResetFilter };
};
