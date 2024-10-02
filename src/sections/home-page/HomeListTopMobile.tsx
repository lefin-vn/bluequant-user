import {
  listDataProps,
  SwiperManyRow,
} from '@/components/swiper/SwiperManyRow';
import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto, GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { alphaRequest } from '@/request/alpha.request';
import { botRequest } from '@/request/bot.request';
import { Box, Skeleton, Stack } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

type Props = {
  type: string;
  orderBy: string;
};

export const HomeListTopMobile = ({ type, orderBy }: Props) => {
  const [bots, setBot] = useState<BotDto[]>([]);
  const [alphas, setAlphas] = useState<AlphaDto[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const fetchBots = useCallback(async () => {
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
      toast.error(e?.data?.message);
    } finally {
      setIsLoading(false);
    }
  }, [type, orderBy]);

  const fetchAlphas = useCallback(async () => {
    try {
      setIsLoading(true);
      const params: GetAlphaListDto = {
        page: 0,
        take: 8,
        orderBy: orderBy as any,
        sortBy: Sort.DESC,
      };
      const res = await alphaRequest.marketplace(params);
      setAlphas(res.data);
    } catch (e: any) {
      toast.error(e?.data?.message);
    } finally {
      setIsLoading(false);
    }
  }, [type, orderBy]);

  useEffect(() => {
    type === listDataProps.Bot ? fetchBots() : fetchAlphas();
  }, [type, orderBy]);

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
            listData={type === listDataProps.Bot ? bots : alphas}
            type={type}
            spaceBetween='16px'
          />
        </Box>
      )}
    </>
  );
};
