import { BotDto } from '@/dto/bot-dto/bot-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
import { ApiKeyDto } from '@/dto/api-key/api-key-dto';

class ApiKeyAuth extends AxiosCSRequest {
  createApiKey = async (body) => {
    return await this.post('', body);
  };
  deleteApiKey = async (id) => {
    return await this.delete(`${id}`);
  };
}

class ApiKeyRequest extends AxiosCSRequest {
  search = async (params: SearchApiKeyDto): Promise<PageDto<ApiKeyDto>> => {
    return await this.get('/search', params);
  };
}

export const apiKeyAuthRequest = new ApiKeyAuth(SSRequest.apiKeyAuthUrl);
export const apiKeyRequest = new ApiKeyRequest(SSRequest.apiKeyUrl);
