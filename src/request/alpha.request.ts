import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsDto } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class AlphaRequest extends AxiosCSRequest {
  marketplace = async (
    params: GetAlphaPStatisticsDto
  ): Promise<PageDto<AlphaPerformanceDto>> => {
    return await this.get('/marketplace', params);
  };
}

export const alphaRequest = new AlphaRequest(SSRequest.alphaUrl);
