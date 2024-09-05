import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class AlphaRequest extends AxiosCSRequest {
  marketplace = async (params: GetAlphaListDto): Promise<PageDto<AlphaDto>> => {
    return await this.get('/search', params);
  };
  alphaDetail = async (id): Promise<any> => {
    return await this.get(`/${id}`);
  };
  alphaUsage = async (id, params): Promise<any> => {
    return await this.get(`/${id}/usage`, params);
  };
}

class AlphaAuth extends AxiosCSRequest {
  create = async (body): Promise<AlphaDto> => {
    return await this.post('', body);
  };

  encodeBuyAlpha = async (id): Promise<any> => {
    return await this.get(`/${id}/buy-encode`);
  };

  encodeMintAlpha = async (id): Promise<any> => {
    return await this.get(`/${id}/mint-encode`);
  };

  changeAlpha = async (id, body): Promise<any> => {
    return await this.put(`/${id}`, body);
  };

  favoriteAlpha = async (): Promise<number[]> => {
    return await this.get(`/favorites-ids`);
  };

  getFavoriteAlphaList = async (param): Promise<number[]> => {
    return await this.get(`/favorites`, param);
  };

  changeFavoriteAlpha = async (
    alphaId: number,
    /**current favorite status of alpha */
    status: boolean
  ): Promise<number[]> => {
    return await this.post(`/${alphaId}/favorite/${status}`);
  };
}

export const alphaRequest = new AlphaRequest(SSRequest.alphaUrl);
export const alphaAuthRequest = new AlphaAuth(SSRequest.alphaAuthUrl);
