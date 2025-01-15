import { Sort } from '@/dto/common.dto';
import { GetAuthorListDto } from '@/dto/user-dto/user-dto';
import { getTopAuthorListStart, getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useEffect } from 'react';

export const useFetchTopAuthor = (
  params: GetAuthorListDto,
  isFirstGetData: boolean = true
) => {
  const dispatch = useAppDispatch();
  const { paramsGetTopAuthorList } = useAppSelector(getUserSlice);

  const paramsDefault: GetAuthorListDto = {
    page: 0,
    take: 10,
    orderBy: 'createdAt',
    sortBy: Sort.DESC,
    isCreatorAlpha: true,
    isCreatorBot: true,
    ...params,
  };

  useEffect(() => {
    isFirstGetData && fetchTopAuthor(paramsDefault);
  }, []);

  const fetchTopAuthor = async (
    params: GetAuthorListDto,
    filterReset = false
  ) => {
    let requestParams: GetAuthorListDto = {
      ...(!filterReset && { ...paramsGetTopAuthorList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getTopAuthorListStart(requestParams));
  };

  const handleFilter = (data: GetAuthorListDto) => {
    fetchTopAuthor({ ...paramsDefault, ...data, page: 0 });
  };
  const handleChangePage = (page: number) => {
    fetchTopAuthor({
      ...paramsGetTopAuthorList,
      page: page - 1,
    });
  };
  return { handleFilter, handleChangePage };
};
