import { LoginResponse, PageDto, QueryListDto } from '@/dto/common.dto';
import { UserDto, UserStatisticDto } from '@/dto/user-dto/user-dto';
import { GetAuthorListSuccess } from '@/redux/actions/user-action';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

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

  getTopAuthorList = async (params: any): Promise<GetAuthorListSuccess> => {
    return await this.get(`/leader-board`, params);
  };

  getUserFavorite = async (id, body): Promise<PageDto<UserDto>> => {
    return await this.get(`/${id}/followers`, body);
  };

  getAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/aum-histories`, params);
  };

  getAlphasAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/alphas-aum-histories`, params);
  };

  getBotsAumHistories = async (id: number, params: any): Promise<any> => {
    return await this.get(`/${id}/bots-aum-histories`, params);
  };

  getStatistic = async (id: number): Promise<UserStatisticDto> => {
    return await this.get(`/${id}/statistic`);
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

  getExchangeBinance = async (): Promise<any> => {
    return await this.get(`/exchange-binance`);
  };

  getUserTransactionHistories = async (params: QueryListDto): Promise<any> => {
    return await this.get(`/deposit-histories`, params);
  };
  sendMailOtp = async (body): Promise<boolean> => {
    return await this.post('/send-otp', body);
  };
  verifyOtp = async (body): Promise<boolean> => {
    return await this.post('/verify-otp', body);
  };
}

export const userRequest = new UserRequest(SSRequest.userUrl);
export const userAuthRequest = new UserAuthRequest(`${SSRequest.userUrl}-auth`);
