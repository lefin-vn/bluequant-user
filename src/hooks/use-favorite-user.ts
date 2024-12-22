import { useState, useEffect } from 'react';
import { useVisible } from './use-visible';
import { alphaRequest } from '@/request/alpha.request';
import { Sort } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { userRequest } from '@/request/user.request';

const useUserFavorite = (id: number) => {
  const [data, setData] = useState<UserDto[]>([]);
  const [itemCount, setItemCount] = useState<Number>();
  const [loading, setLoading] = useState(true);
  const { handleClose, open, handleOpen } = useVisible();
  const paramsDefault = {
    page: 0,
    take: 15,
    orderBy: 'createdAt',
    sortBy: Sort.DESC,
  };
  const fetchData = async () => {
    const response = await userRequest.getUserFavorite(id, {
      ...paramsDefault,
    });
    setData(response.data as UserDto[]);
    setItemCount(response.meta.itemCount);
  };

  const onLoadMore = async (page) => {
    const response = await userRequest.getUserFavorite(id, {
      ...paramsDefault,
      page: page,
    });
    setData((prevData) => [...prevData, ...(response.data as UserDto[])]);
  };

  return {
    handleClose,
    handleOpen,
    open,
    onLoadMore,
    data,
    itemCount,
    setData,
    fetchData,
    setLoading,
    loading,
  };
};

export default useUserFavorite;
