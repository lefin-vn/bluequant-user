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
}

class UserAuthRequest extends AxiosCSRequest {
  updateMyProfile = async (data: UserDto): Promise<UserDto> => {
    return await this.put('/profile', data);
  };

  getMyProfile = async (): Promise<UserDto> => {
    return await this.get('/profile');
  };

  getExchangeBinance = async (): Promise<any> => {
    return await this.get(`/exchange-binance`);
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
