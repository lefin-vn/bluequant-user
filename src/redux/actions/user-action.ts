import { PayloadName } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';

export type GetUserInforByUserIdStart = Record<PayloadName, any>;

export type GetUserInfoSuccess = Record<PayloadName, UserDto>;
