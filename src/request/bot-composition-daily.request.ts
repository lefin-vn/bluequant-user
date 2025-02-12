import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotCompositionDaily extends AxiosCSRequest {
  getAlphasAumHistoryForUser = async (
    id: number,
    params: any
  ): Promise<any> => {
    return await this.get(`/${id}/search-alphas-aum`, params);
  };

  getBotsAumHistoryForUser = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/search-bots-aum`, params);
  };

  getAlphaAumHistoriesById = async (id, params): Promise<any> => {
    return await this.get(`/alpha/${id}/aum-histories`, params);
  };

  getAlphaFeeHistoriesById = async (id, params): Promise<any> => {
    return await this.get(`/alpha/${id}/fee-histories`, params);
  };
}

export const botCompositionDailyRequest = new BotCompositionDaily(
  SSRequest.botCompositionDailyUrl
);
