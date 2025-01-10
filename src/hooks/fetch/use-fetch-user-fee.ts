import { PageDto, Sort } from '@/dto/common.dto';
import { SearchUserFeeDto, UserFeeDto } from '@/dto/user-fee/user-fee-dto';
import { userFeeRequest } from '@/request/userFee.request';
import { FilterUtils } from '@/utils/filter';
import { useEffect, useState } from 'react';

export function useFetchUserFee(
  params: SearchUserFeeDto = {},
  isFirstGetData: boolean = true
) {
  const [paramsState, setParamsState] = useState<SearchUserFeeDto>(
    params || {}
  );
  const [isLoading, setIsLoading] = useState(false);
  const [userFeeList, setUserFeeList] = useState<PageDto<UserFeeDto> | any>({});
  const paramsDefault: SearchUserFeeDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    ...paramsState,
  };

  useEffect(() => {
    isFirstGetData && fetchUserFeeList(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserFeeList = async (
    params: SearchUserFeeDto,
    filterReset = false
  ) => {
    setParamsState(params);
    let requestParams: SearchUserFeeDto = {
      ...(!filterReset && { ...paramsState }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    try {
      setIsLoading(true);
      const response = await userFeeRequest.getFeeList(requestParams);
      setUserFeeList(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilter = (data: SearchUserFeeDto) => {
    fetchUserFeeList({
      ...data,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchUserFeeList({
      ...paramsState,
      page: page - 1,
    });
  };

  return {
    handleChangePage,
    handleFilter,
    userFeeList,
    isLoading,
  };
}
