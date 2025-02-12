import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { UserDto } from '@/dto/user-dto/user-dto';

class UserFavoriteRequest extends AxiosCSRequest {
  getUserFavorite = async (id, body): Promise<PageDto<UserDto>> => {
    return await this.get(`/${id}/followers`, body);
  };
}

class UserFavoriteAuthRequest extends AxiosCSRequest {
  favoriteAlpha = async (): Promise<number[]> => {
    return await this.get(`/alpha/favorites-ids`);
  };

  getFavoriteAlphaList = async (param): Promise<number[]> => {
    return await this.get(`/alpha/favorites`, param);
  };

  changeFavoriteAuthor = async (
    authorId: number,
    /**current favorite status of author */
    status: boolean
  ): Promise<number[]> => {
    return await this.post(`/${authorId}/favorite-user/${status}`);
  };

  changeFavoriteBot = async (
    botId: number,
    /**current favorite status of bot */
    status: boolean
  ): Promise<number[]> => {
    return await this.post(`/${botId}/favorite-bot/${status}`);
  };

  changeFavoriteAlpha = async (
    alphaId: number,
    /**current favorite status of alpha */
    status: boolean
  ): Promise<number[]> => {
    return await this.post(`/${alphaId}/favorite-alpha/${status}`);
  };
}

export const userFavoriteRequest = new UserFavoriteRequest(
  SSRequest.userFavoriteUrl
);
export const userFavoriteAuthRequest = new UserFavoriteAuthRequest(
  SSRequest.userFavoriteAuthUrl
);
