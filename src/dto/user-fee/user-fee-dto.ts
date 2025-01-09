import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';

export interface UserFeeDto extends AbstractTimeEntityDto {
  startDate?: string;
  userId?: number;
  endDate?: string;
  fee?: string;
  status?: string;
  profit?: string;
  lastStatisticDate?: string;
  note?: string;
  emailCount?: number;
  user?: UserDto;
}

export interface SearchUserFeeDto extends QueryListDto {
  fromFee?: number;
  toFee?: number;
  startDate?: Date;
  endDate?: Date;
  userId?: number;
  userName?: string;
  userAddress?: string;
  status?: string;
  emailCount?: number;
}
