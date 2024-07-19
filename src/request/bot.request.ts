import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotRequest extends AxiosCSRequest {
  getPStatistics = async (
    params: GetBotPStatisticsDto
  ): Promise<PageDto<BotPStatisticDto>> => {
    return await this.get('/marketplace', params);
  };
}

class BotAuthRequest extends AxiosCSRequest {
  create = async (data: Promise<BotPStatisticDto>) => {
    return await this.post('', data);
  };

  getAll = async (): Promise<PageDto<BotPStatisticDto>> => {
    return await this.get('/all');
  };

  getDetail = async (id: number): Promise<BotPStatisticDto> => {
    return await this.get(`/${id}`);
  };
}

export const botRequest = new BotRequest(SSRequest.alphaUrl);
export const botAuthRequest = new BotAuthRequest(SSRequest.botAuthUrl);
