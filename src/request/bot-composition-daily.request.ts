import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotCompositionDaily extends AxiosCSRequest {
  getAlphasAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/search-alphas-aum`, params);
  };

  getBotsAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/search-bots-aum`, params);
  };

  getAumHistories = async (id, params): Promise<any> => {
    return await this.get(`/${id}/aum-histories`, params);
  };

  getFeeHistories = async (id, params): Promise<any> => {
    return await this.get(`/${id}/fee-histories`, params);
  };
}

export const botCompositionDailyRequest = new BotCompositionDaily(
  SSRequest.botCompositionDailyUrl
);
