import { BotAlgorithm } from '@/dto/bot-dto/bot-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotAlgorithmRequest extends AxiosCSRequest {
  search = async (): Promise<BotAlgorithm[]> => {
    return await this.get('/search');
  };
}

export const botAlgorithmRequest = new BotAlgorithmRequest(
  SSRequest.botAlgorithmUrl
);
