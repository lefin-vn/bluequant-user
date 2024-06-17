import { PayloadName } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';

export type GetUserProfileByIdStart = Record<PayloadName, any>;

export type GetUserProfileSuccess = Record<PayloadName, UserDto>;

export type UpdateUserProfile = Record<PayloadName, UserDto>;
