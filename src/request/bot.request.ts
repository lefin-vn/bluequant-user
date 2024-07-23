import { BotDto, BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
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

  getAll = async (
    params: GetBotPStatisticsDto
  ): Promise<PageDto<BotPStatisticDto>> => {
    return await this.get('/all', params);
  };

  getDetail = async (id: number): Promise<any> => {
    return await this.get(`/${id}`);
  };
}

class BotAuthRequest extends AxiosCSRequest {
  create = async (data: Promise<BotPStatisticDto>) => {
    return await this.post('', data);
  };

  update = async (id, data): Promise<any> => {
    return await this.put(`/${id}`, data);
  };
}

export const botRequest = new BotRequest(SSRequest.botUrl);
export const botAuthRequest = new BotAuthRequest(SSRequest.botAuthUrl);
