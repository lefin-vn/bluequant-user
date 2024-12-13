import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
import { PageDto, Sort } from '@/dto/common.dto';
import { GetOrderDto, IOrderTrade } from '@/dto/order-dto/order-dto';
import { transactionAPI } from '@/request/transaction.request';
import { FilterUtils } from '@/utils/filter';
import { useEffect, useState } from 'react';

export function useFetchBotOrderTrade(
  params: GetOrderDto,
  isFirstGetData: boolean = true
) {
  const [paramsState, setParamsState] = useState<GetOrderDto>(params || {});
  const [isLoading, setIsLoading] = useState(false);
  const [histories, setHistories] = useState<PageDto<IOrderTrade> | any>({});
  const paramsDefault: GetOrderDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    ...paramsState,
  };

  useEffect(() => {
    isFirstGetData && fetchOrderList(paramsDefault, true);
  }, []);

  const fetchOrderList = async (params: GetOrderDto, filterReset = false) => {
    setParamsState(params);
    let requestParams: GetOrderDto = {
      ...(!filterReset && { ...paramsState }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    try {
      setIsLoading(true);
      const response = await transactionAPI.getHistoryTrade(requestParams);
      setHistories(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = (data: SearchApiKeyDto) => {
    fetchOrderList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchOrderList(
      {
        ...paramsDefault,
        orderBy: paramsState?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: GetAlphaPStatisticsSort) => {
    fetchOrderList({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchOrderList({
      ...paramsState,
      page: page - 1,
    });
  };

  return {
    handleChangePage,
    handleChangeSort,
    handleFilter,
    histories,
    isLoading,
  };
}
