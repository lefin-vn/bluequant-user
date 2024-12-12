import { botRequest } from '@/request/bot.request';
import useSWR from 'swr';

export const useCheckBotIsWaitComposition = ({ botId }) => {
  const { data: isBotWaitingComposition, isLoading } = useSWR(
    botId ? 'getBotIsWaitComposition' : null,
    () => botRequest.getBotIsWaitComposition(botId)
  );

  return { isLoading, isBotWaitingComposition };
};
