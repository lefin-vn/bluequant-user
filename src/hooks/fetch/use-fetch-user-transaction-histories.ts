import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
import { PageDto, QueryListDto, Sort } from '@/dto/common.dto';
import { SearchUserTransactionDto } from '@/dto/user-dto/user-transaction.dto';
import { botTransactionAuthRequest } from '@/request/bot-transaction.request';
import { userAuthRequest } from '@/request/user.request';
import { FilterUtils } from '@/utils/filter';
import { useEffect, useState } from 'react';

export function useFetchUserTransactionHistories(
  params: SearchUserTransactionDto,
  isFirstGetData: boolean = true
) {
  const [paramsState, setParamsState] = useState<SearchUserTransactionDto>(
    params || {}
  );
  const [isLoading, setIsLoading] = useState(false);
  const [histories, setHistories] = useState<PageDto<any> | any>({});
  const paramsDefault: QueryListDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    ...paramsState,
  };

  useEffect(() => {
    isFirstGetData && fetchUserTransaction(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserTransaction = async (
    params: SearchApiKeyDto,
    filterReset = false
  ) => {
    setParamsState(params);
    let requestParams: SearchApiKeyDto = {
      ...(!filterReset && { ...paramsState }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    try {
      setIsLoading(true);
      const response =
        await botTransactionAuthRequest.getUserTransactionHistories(
          requestParams
        );
      setHistories(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = (data: SearchApiKeyDto) => {
    fetchUserTransaction({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchUserTransaction(
      {
        ...paramsDefault,
        orderBy: paramsState?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: AlphaSort) => {
    fetchUserTransaction({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchUserTransaction({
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
