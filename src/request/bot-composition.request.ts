import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotCompositionRequest extends AxiosCSRequest {
  alphaUsage = async (id, params): Promise<any> => {
    return await this.get(`/alpha/${id}/usage`, params);
  };

  getBotComposition = async (id: number): Promise<any> => {
    return await this.get(`/${id}`);
  };
}

export const botCompositionRequest = new BotCompositionRequest(
  SSRequest.botCompositionUrl
);
