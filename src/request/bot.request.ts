import {
  BotAlgorithm,
  BotDto,
  GetBotTransactionDto,
  SearchBotDto,
} from '@/dto/bot-dto/bot-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class BotRequest extends AxiosCSRequest {
  getPStatistics = async (params: SearchBotDto): Promise<PageDto<BotDto>> => {
    return await this.get('/marketplace', params);
  };

  getAll = async (params: SearchBotDto): Promise<PageDto<BotDto>> => {
    return await this.get('/all', params);
  };

  getAllAlgorithm = async (): Promise<BotAlgorithm[]> => {
    return await this.get('/all-algorithm');
  };

  getDetail = async (id: number): Promise<any> => {
    return await this.get(`/${id}`);
  };

  getAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/aum-histories`, params);
  };

  getTotalInvestUser = async (id?: number): Promise<number> => {
    return await this.get(`/${id}/total-invest`);
  };

  getBotTransaction = async (params: GetBotTransactionDto): Promise<any> => {
    return await this.get(`/bot-transaction/search`, params);
  };

  getBotComposition = async (id: number): Promise<any> => {
    return await this.get(`/${id}/composition`);
  };

  getBotIsWaitComposition = async (id: number): Promise<boolean> => {
    return await this.get(`/${id}/is-wait-composition`);
  };
  getBotTransactionDetail = async (params: any): Promise<any> => {
    return await this.get(`/bot-transaction/detail`, params);
  };
}

class BotAuthRequest extends AxiosCSRequest {
  create = async (data: Promise<BotDto>) => {
    return await this.post('', data);
  };

  update = async (id, data): Promise<any> => {
    return await this.put(`/${id}`, data);
  };

  deposit = async (id, data): Promise<any> => {
    return await this.post(`/${id}/deposit`, data);
  };

  withdraw = async (id, data): Promise<any> => {
    return await this.post(`/${id}/withdraw`, data);
  };

  updateBotTransaction = async (id, data): Promise<any> => {
    return await this.put(`/${id}/bot-transaction`, data);
  };

  getProfit = async (id): Promise<any> => {
    return await this.get(`/${id}/profit`);
  };

  updateBotTemporary = async (id, data): Promise<any> => {
    return await this.put(`/${id}/update-temporary`, data);
  };

  submit = async (id, data): Promise<any> => {
    return await this.put(`/${id}/submit-bot`, data);
  };
}

export const botRequest = new BotRequest(SSRequest.botUrl);
export const botAuthRequest = new BotAuthRequest(SSRequest.botAuthUrl);
