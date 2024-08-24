import { LoginResponse, PageDto } from '@/dto/common.dto';
import { UserDto, UserStatisticDto } from '@/dto/user-dto/user-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { GetAuthorListSuccess } from '@/redux/actions/user-action';

class UserRequest extends AxiosCSRequest {
  getInfoById = async (id: number): Promise<UserDto> => {
    return await this.get(`/${id}`);
  };

  loginByWallet = async (body): Promise<LoginResponse> => {
    return await this.post(`/login-by-wallet`, body);
  };

  getAuthorList = async (params: any): Promise<GetAuthorListSuccess> => {
    return await this.get(`/search`, params);
  };
  getUserFavorite = async (id, body): Promise<PageDto<UserDto>> => {
    return await this.get(`/${id}/followers`, body);
  };

  getAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/aum-histories`, params);
  };
}

class UserAuthRequest extends AxiosCSRequest {
  updateMyProfile = async (data: UserDto): Promise<UserDto> => {
    return await this.put('/profile', data);
  };

  getMyProfile = async (): Promise<UserDto> => {
    return await this.get('/profile');
  };

  changeFavoriteAuthor = async (
    authorId: number,
    /**current favorite status of author */
    status: boolean
  ): Promise<number[]> => {
    return await this.post(`/${authorId}/favorite/${status}`);
  };

  getStatistic = async (): Promise<UserStatisticDto> => {
    return await this.get('/statistic');
  };
}

export const userRequest = new UserRequest(SSRequest.userUrl);
export const userAuthRequest = new UserAuthRequest(`${SSRequest.userUrl}-auth`);
