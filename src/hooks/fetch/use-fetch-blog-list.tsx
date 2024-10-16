import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { SearchBlogDto } from '@/dto/blog/blog';
import { Sort } from '@/dto/common.dto';
import { getBlogSlice, getBlogStart } from '@/redux/slices/blog-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FilterUtils } from '@/utils/filter';
import { useEffect } from 'react';

export function useFetchBlogList(
  params: SearchBlogDto,
  isFirstGetData: boolean = true
) {
  const dispatch = useAppDispatch();

  const { paramsGetBlogList } = useAppSelector(getBlogSlice);

  const paramsDefault: SearchBlogDto = {
    page: 0,
    take: params.take || 12,
    sortBy: Sort.DESC,
    ...params,
  };

  useEffect(() => {
    isFirstGetData && fetchBlogList(paramsDefault, true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchBlogList = (params: SearchBlogDto, filterReset = false) => {
    let requestParams: SearchBlogDto = {
      ...(!filterReset && { ...paramsGetBlogList }),
      ...params,
    };
    requestParams = FilterUtils.cleanObject(requestParams);
    dispatch(getBlogStart(requestParams));
  };

  const handleFilter = (data: SearchBlogDto) => {
    fetchBlogList({
      ...data,
      page: 0,
    });
  };

  const handleResetFilter = () => {
    fetchBlogList(
      {
        ...paramsDefault,
        orderBy: paramsGetBlogList?.orderBy,
      },
      true
    );
  };

  const handleChangeSort = (orderBy: GetAlphaPStatisticsSort) => {
    fetchBlogList({
      orderBy,
      sortBy: Sort.DESC,
      page: 0,
    });
  };

  const handleChangePage = (page: number) => {
    fetchBlogList({
      ...paramsGetBlogList,
      page: page - 1,
    });
  };

  return {
    handleChangePage,
    handleChangeSort,
    handleFilter,
    handleResetFilter,
  };
}
