import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
import { PageDto, QueryListDto, Sort } from '@/dto/common.dto';
import { botTransactionAuthRequest } from '@/request/bot-transaction.request';
import { userAuthRequest } from '@/request/user.request';
import { FilterUtils } from '@/utils/filter';
import { useEffect, useState } from 'react';

export function useFetchUserTransactionHistories(
  params: QueryListDto,
  isFirstGetData: boolean = true
) {
  const [paramsState, setParamsState] = useState<QueryListDto>(params || {});
  const [isLoading, setIsLoading] = useState(false);
  const [histories, setHistories] = useState<PageDto<any> | any>({});
  const paramsDefault: QueryListDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    ...paramsState,
  };

  useEffect(() => {
    isFirstGetData && fetchApiKeyList(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchApiKeyList = async (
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
    fetchApiKeyList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchApiKeyList(
      {
        ...paramsDefault,
        orderBy: paramsState?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: AlphaSort) => {
    fetchApiKeyList({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchApiKeyList({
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
