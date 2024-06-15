import { UserDto } from '@/dto/user-dto/user-dto';
import { AxiosCSRequest } from './axios';
import { SSRequest } from './server-side';

class UserRequest extends AxiosCSRequest {
  getInfoById = async (id: number): Promise<UserDto> => {
    return await this.get(
      `/${id}/info`,
      {},
      {
        headers: {
          'Cache-Control': 'max-age=600',
        },
      }
    );
  };
}

const userRequest = new UserRequest(SSRequest.userUrl);

export default userRequest;
