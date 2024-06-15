import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsDto } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class AlphaRequest extends AxiosCSRequest {
  getPStatistics = async (
    params: GetBotPStatisticsDto
  ): Promise<PageDto<BotPStatisticDto>> => {
    return await this.get('/marketplace', params);
  };
}

const botRequest = new AlphaRequest(SSRequest.alphaUrl);

export default botRequest;
