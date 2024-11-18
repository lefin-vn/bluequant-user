import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { getBotSlice, getBotTemporariesStart } from '@/redux/slices/bot-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useEffect } from 'react';

export const useFetchBotTemporary = () => {
  const { botTemporaries } = useAppSelector(getBotSlice);
  const dispatch = useAppDispatch();

  const fetchData = async () => {
    const params = {
      page: 0,
      take: 10,
      orderBy: 'createdAt',
      sortBy: Sort.DESC,
      status: BotStatus.TEMPORARY,
    };
    dispatch(getBotTemporariesStart(params));
  };

  useEffect(() => {
    if (botTemporaries.length === 0) fetchData();
  }, []);
};
