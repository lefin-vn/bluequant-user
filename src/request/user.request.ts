import { LoginResponse } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class UserRequest extends AxiosCSRequest {
  getInfoById = async (id: number): Promise<UserDto> => {
    return await this.get(`/${id}/info`);
  };

  loginByWallet = async (body): Promise<LoginResponse> => {
    return await this.post(`/login-by-wallet`, body);
  };
}

class UserAuthRequest extends AxiosCSRequest {
  updateMyProfile = async (data: UserDto): Promise<UserDto> => {
    return await this.put('/profile', data);
  };

  getMyProfile = async (): Promise<UserDto> => {
    return await this.get('/profile');
  };
}

export const userRequest = new UserRequest(SSRequest.userUrl);
export const userAuthRequest = new UserAuthRequest(`${SSRequest.userUrl}-auth`);
