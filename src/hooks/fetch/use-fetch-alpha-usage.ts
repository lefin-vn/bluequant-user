import { Sort } from '@/dto/common.dto';
import { alphaRequest } from '@/request/alpha.request';
import { useEffect, useState } from 'react';
import { useVisible } from '../use-visible';
import { BotCompositions } from '@/dto/bot-dto/bot-dto';
import { botCompositionRequest } from '@/request/bot-composition.request';

export const useFetchAlphaUsage = (alphaId: number) => {
  const [data, setData] = useState<BotCompositions[]>([]);
  const [itemCount, setItemCount] = useState<Number>();
  const [loading, setLoading] = useState(false);
  const { handleClose, open, handleOpen } = useVisible();
  const paramsDefault = {
    page: 0,
    take: 7,
    orderBy: 'createdAt',
    sortBy: Sort.DESC,
    id: alphaId,
  };
  useEffect(() => {
    const fetchData = async () => {
      const response = await botCompositionRequest.alphaUsage(alphaId, {
        ...paramsDefault,
      });
      setData(response?.data as BotCompositions[]);
      setItemCount(response?.meta?.itemCount);
    };
    fetchData();
  }, []);

  const onLoadMore = async (page) => {
    const response = await botCompositionRequest.alphaUsage(alphaId, {
      ...paramsDefault,
      page: page,
    });
    setData((prevData) => [
      ...prevData,
      ...(response.data as BotCompositions[]),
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
