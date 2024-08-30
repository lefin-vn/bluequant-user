import { useState, useEffect } from 'react';
import { useVisible } from './use-visible';
import { Sort } from '@/dto/common.dto';
import { transactionAPI } from '@/request/transaction.request';
import { TransactionDto } from '@/dto/transaction-dto/transaction-dto';
import { TransactionType } from '@/dto/transaction-dto/transaction.enum';

const useAlphaDetailHistory = (alphaId: number) => {
  const [data, setData] = useState<TransactionDto[]>([]);
  const [itemCount, setItemCount] = useState<Number>(0);
  const [loading, setLoading] = useState(false);
  const { handleClose, open, handleOpen } = useVisible();
  const paramsDefault = {
    page: 0,
    take: 7,
    orderBy: 'createdAt',
    sortBy: Sort.DESC,
    alphaId: alphaId,
    type: TransactionType.BUY_ALPHA,
  };
  useEffect(() => {
    const fetchData = async () => {
      const response = await transactionAPI.searchTransaction({
        ...paramsDefault,
      });
      setData(response?.data as TransactionDto[]);
      setItemCount(response?.meta?.itemCount);
    };
    fetchData();
  }, []);

  const onLoadMore = async (page) => {
    const response = await transactionAPI.searchTransaction({
      ...paramsDefault,
      page: page,
    });
    setData((prevData) => [
      ...prevData,
      ...(response.data as TransactionDto[]),
    ]);
  };

  return {
    handleClose,
    handleOpen,
    open,
    onLoadMore,
    data,
    itemCount,
    setData,
    setLoading,
    loading,
  };
};

export default useAlphaDetailHistory;
