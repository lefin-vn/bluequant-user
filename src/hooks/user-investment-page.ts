import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { IExchangeType } from '@/dto/common.dto';
import { useIntlRouter } from '@/navigation';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import { SelectChangeEvent } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useFetchBotTransaction } from './fetch/use-fetch-bot-transaction';

export function useInvestmentPage({ userInfo, isMyProfile }) {
  const route = useIntlRouter();
  const searchParams = useSearchParams();

  const { botTransactions, paramsGetBotTransaction } =
    useAppSelector(getBotSlice);

  const exchangeTabParams = searchParams?.get('exchangeTab');
  const exchangeTab = exchangeTabParams || IExchangeType.BINANCE;

  const [status, setStatus] = useState<BotTransactionStatus | 'all'>('all');

  const { handleFilter } = useFetchBotTransaction({
    ...paramsGetBotTransaction,
    page: 0,
    take: Number.MAX_SAFE_INTEGER,
    userId: userInfo.id,
  });

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as any);
    const status =
      event.target.value === 'all' ? '' : (event.target.value as any);
    handleFilter({
      ...paramsGetBotTransaction,
      status,
    });
  };

  const relativePathUrl = isMyProfile
    ? `/my-profile`
    : `${GenerateUtil.genUserUrl(userInfo)}`;

  const onChangeExchangeTab = (valueParam) => {
    route.push(
      `${relativePathUrl}?tab=INVESTMENT&exchangeTab=${valueParam}`,
      {}
    );
  };

  const totalInvest = botTransactions.data?.reduce(
    (total, item) => total + Number(item.totalDeposit) || 0,
    0
  );

  const totalPnl = botTransactions.data?.reduce(
    (total, item) => total + Number(item.pnl) || 0,
    0
  );

  const totalTrade = botTransactions.data?.reduce(
    (total, item) => total + Number(item.totalTrade) || 0,
    0
  );

  return {
    onChangeExchangeTab,
    exchangeTab,
    handleChangeSelectStatus,
    status,
    botTransactions,
    totalPnl,
    totalInvest,
    totalTrade,
  };
}
