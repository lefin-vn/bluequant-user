import { BotDto, GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus, GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { botRequest } from '@/request/bot.request';
import { useEffect, useState } from 'react';
import { BotListByStatistic } from '../bot-list/BotListByPerformanceStatistics';

export const HomeListBot = ({
  orderBy,
}: {
  orderBy: GetBotPStatisticsSort;
}) => {
  const [bots, setBot] = useState<BotDto[]>([]);

  const fetchBots = async () => {
    const params: GetBotPStatisticsDto = {
      page: 0,
      take: 8,
      orderBy: orderBy as any,
      sortBy: Sort.DESC,
      status: BotStatus.REGULAR,
    };
    const res = await botRequest.getAll(params);
    setBot(res.data);
  };

  useEffect(() => {
    fetchBots();
  }, [orderBy]);

  return (
    <BotListByStatistic
      bots={bots}
      itemProps={{
        sm: 3,
        xs: 12,
      }}
    />
  );
};
