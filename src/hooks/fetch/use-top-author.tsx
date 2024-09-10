import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useEffect } from 'react';
import { Sort } from '@/dto/common.dto';
import { FilterUtils } from '@/utils/filter';
import { getTopAuthorListStart, getUserSlice } from '@/redux/slices/user-slice';
import { GetAuthorListDto } from '@/dto/user-dto/user-dto';

export const useFetchTopAuthor = (params: GetAuthorListDto) => {
  const dispatch = useAppDispatch();
  const { paramsGetTopAuthorList, topAuthorList } =
    useAppSelector(getUserSlice);

  const paramsDefault: GetAuthorListDto = {
    page: 0,
    take: 10,
    orderBy: 'createdAt',
    sortBy: Sort.ASC,
    ...params,
  };

  useEffect(() => {
    fetchTopAuthor(paramsDefault);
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
