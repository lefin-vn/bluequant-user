import { SwiperManyRow } from '@/components/swiper/SwiperManyRow';
import { BotAlphaValue } from '@/components/toggle/BotAlphaToggle';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { alphaRequest } from '@/request/alpha.request';
import { botRequest } from '@/request/bot.request';
import { Box, Skeleton, Stack } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { IHomeListTop } from './HomeListTop';

export const HomeListTopMobile = ({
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
        <Box>
          <Stack alignItems='center' spacing={1}>
            <Skeleton variant='circular' width={40} height={40} />

            <Skeleton variant='text' width='40%' height={40} />
          </Stack>

          <Stack alignItems='center' spacing={1}>
            <Skeleton variant='text' width='50%' height={80} />

            <Skeleton variant='text' width='50%' height={80} />
          </Stack>

          <Skeleton variant='rectangular' width='100%' height={120} />
        </Box>
      ) : (
        <Box paddingBottom={2}>
          <SwiperManyRow
            numberRow={1}
            listData={type === BotAlphaValue.Bot ? bots : alphas}
            type={type}
            spaceBetween='16px'
          />
        </Box>
      )}
    </>
  );
};
