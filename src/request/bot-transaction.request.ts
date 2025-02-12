import { QueryListDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotTransaction extends AxiosCSRequest {
  getUserTransactionHistories = async (params: QueryListDto): Promise<any> => {
    return await this.get(`/deposit-histories`, params);
  };
}

export const botTransactionAuthRequest = new BotTransaction(
  SSRequest.botTransactionAuthUrl
);
