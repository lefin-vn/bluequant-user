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

const userRequest = new UserRequest(SSRequest.userUrl);

export default userRequest;
