import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class AlphaRequest extends AxiosCSRequest {
  marketplace = async (params: GetAlphaListDto): Promise<PageDto<AlphaDto>> => {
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

  encodeMintAlpha = async (id): Promise<any> => {
    return await this.get(`/${id}/mint-encode`);
  };

  changeAlpha = async (id, body): Promise<any> => {
    return await this.put(`/${id}`, body);
  };

  favoriteAlpha = async (
    alphaId: number,
    favoriteStatus?: boolean
  ): Promise<boolean> => {
    return await this.post(`/favorite`, { alphaId, favoriteStatus });
  };
}

export const alphaRequest = new AlphaRequest(SSRequest.alphaUrl);
export const alphaAuthRequest = new AlphaAuth(SSRequest.alphaAuthUrl);
