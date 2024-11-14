import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { useEffect, useState } from 'react';

export const useFetchBotTemporary = () => {
  const [botTemporaries, setBotTemporaries] = useState<BotDto[]>([]);

  const fetchData = async () => {
    const response = await botRequest.getAll({
      page: 0,
      take: 10,
      orderBy: 'createdAt',
      sortBy: Sort.DESC,
      status: BotStatus.TEMPORARY,
    });

    setBotTemporaries(response.data as BotDto[]);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    botTemporaries,
  };
};
