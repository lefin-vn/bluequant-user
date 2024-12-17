import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { SkeletonItemHome } from '@/components/skeleton/skeletion-item-home';
import { BotAlphaValue } from '@/components/toggle/BotAlphaToggle';
import { AlphaDto, SearchAlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto, SearchBotDto } from '@/dto/bot-dto/bot-dto';
import { alphaRequest } from '@/request/alpha.request';
import { botRequest } from '@/request/bot.request';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { BotListByStatistic } from '../bot-list/BotListByPerformanceStatistics';

export interface IHomeListTop {
  type: BotAlphaValue;
  paramsSearchAlpha?: SearchAlphaDto;
  paramsSearchBot?: SearchBotDto;
}

export const HomeListTop = ({
  type,
  paramsSearchAlpha,
  paramsSearchBot,
}: IHomeListTop) => {
  const [bots, setBot] = useState<BotDto[]>([]);
  const [alphas, setAlphas] = useState<AlphaDto[]>([]);

  const [isLoading, setIsLoading] = useState(false);

  const fetchBots = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await botRequest.getAll(paramsSearchBot || {});
      setBot(res.data);
    } catch (e: any) {
      toast.error(e?.data?.message);
    } finally {
      setIsLoading(false);
    }
  }, [type, paramsSearchBot]);

  const fetchAlphas = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await alphaRequest.search(paramsSearchAlpha || {});
      setAlphas(res.data);
    } catch (e: any) {
      toast.error(e?.data?.message);
    } finally {
      setIsLoading(false);
    }
  }, [type, paramsSearchAlpha]);

  useEffect(() => {
    type === BotAlphaValue.Bot ? fetchBots() : fetchAlphas();
  }, [type, paramsSearchAlpha, paramsSearchBot]);

  return (
    <>
      {isLoading ? (
        <SkeletonItemHome />
      ) : type === BotAlphaValue.Bot ? (
        <BotListByStatistic
          bots={bots}
          itemProps={{
            sm: 3,
            xs: 12,
          }}
        />
      ) : (
        <CardAlphaGridShare
          alphas={alphas}
          itemProps={{
            sm: 3,
            xs: 12,
          }}
        />
      )}
    </>
  );
};
