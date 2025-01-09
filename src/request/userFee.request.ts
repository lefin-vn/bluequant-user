import { PageDto } from '@/dto/common.dto';
import { UserFeeDto } from '@/dto/user-fee/user-fee-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

class UserFeeRequest extends AxiosCSRequest {
  getFeeList = async (params: any): Promise<PageDto<UserFeeDto>> => {
    return await this.get(`/search`, params);
  };
}

export const userFeeRequest = new UserFeeRequest(SSRequest.userFeeUrl);
