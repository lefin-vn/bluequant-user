import { SkeletonItemHome } from '@/components/skeleton/skeletion-item-home';
import { BotDto, GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { botRequest } from '@/request/bot.request';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { BotListByStatistic } from '../bot-list/BotListByPerformanceStatistics';

export const HomeListBot = ({ orderBy }: { orderBy: any }) => {
  const [bots, setBot] = useState<BotDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchBots = async () => {
    try {
      setIsLoading(true);
      const params: GetBotPStatisticsDto = {
        page: 0,
        take: 8,
        orderBy: orderBy as any,
        sortBy: Sort.DESC,
        status: BotStatus.REGULAR,
      };
      const res = await botRequest.getAll(params);
      setBot(res.data);
    } catch (e: any) {
      await toast.error(e.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBots();
  }, [orderBy]);

  return (
    <>
      {isLoading ? (
        <SkeletonItemHome />
      ) : (
        <BotListByStatistic
          bots={bots}
          itemProps={{
            sm: 3,
            xs: 12,
          }}
        />
      )}
    </>
  );
};
