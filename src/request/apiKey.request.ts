import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class ApiKeyAuth extends AxiosCSRequest {
  createApiKey = async (body) => {
    return await this.post('', body);
  };
}

export const apiKeyAuthRequest = new ApiKeyAuth(SSRequest.apiKeyAuthUrl);
