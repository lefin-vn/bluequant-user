import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsDto } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class AlphaRequest extends AxiosCSRequest {
  marketplace = async (
    params: GetAlphaPStatisticsDto
  ): Promise<PageDto<AlphaPerformanceDto>> => {
    return await this.get('/marketplace', params);
  };
  alphaDetail = async (id): Promise<any> => {
    return await this.get(`/${id}`);
  };
}

class AlphaAuth extends AxiosCSRequest {
  create = async (body): Promise<AlphaDto> => {
    return await this.post('', body);
  };
  encodeBuyAlpha = async (id): Promise<any> => {
    return await this.get(`/${id}/buy-encode`);
  };
  changeAvatarAlpha = async (id, body): Promise<any> => {
    return await this.put(`/${id}`, body);
  };
}

export const alphaRequest = new AlphaRequest(SSRequest.alphaUrl);
export const alphaAuthRequest = new AlphaAuth(SSRequest.alphaAuthUrl);
