import { GetBotTransactionDto } from '@/dto/bot-dto/bot-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotUserStatisticRequest extends AxiosCSRequest {
  getBotTransactionDetail = async (params: any): Promise<any> => {
    return await this.get(`/bot-transaction/detail`, params);
  };

  getBotTransaction = async (params: GetBotTransactionDto): Promise<any> => {
    return await this.get(`/bot-transaction/search`, params);
  };
}

export const botUserStatisticRequest = new BotUserStatisticRequest(
  SSRequest.botUserStatisticUrl
);
