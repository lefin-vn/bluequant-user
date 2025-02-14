import { PageDto } from '@/dto/common.dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { UserDto, UserStatisticDto } from '@/dto/user-dto/user-dto';

class UserStatisticRequest extends AxiosCSRequest {
  getStatistic = async (id: number): Promise<UserStatisticDto> => {
    return await this.get(`/${id}`);
  };
}

export const userStatisticRequest = new UserStatisticRequest(
  SSRequest.userStatisticUrl
);
