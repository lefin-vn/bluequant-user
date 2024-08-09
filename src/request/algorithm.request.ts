import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { BotAlgorithm } from '@/dto/algorithm';

class AlgorithmRequest extends AxiosCSRequest {
  getAll = async (): Promise<BotAlgorithm[]> => {
    return await this.get('/all');
  };
}

export const algorithmRequest = new AlgorithmRequest(SSRequest.algorithmUrl);
