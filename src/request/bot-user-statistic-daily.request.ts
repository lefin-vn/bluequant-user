import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotUserStatisticDailyRequest extends AxiosCSRequest {
  getUserAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/user/${id}/aum-histories`, params);
  };

  getBotAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/bot/${id}/aum-histories`, params);
  };
}

export const botUserStatisticDailyRequest = new BotUserStatisticDailyRequest(
  SSRequest.botUserStatisticDailyUrl
);
