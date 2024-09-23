import { PageDto, PayloadName } from '@/dto/common.dto';
import { GetAuthorListDto, UserDto } from '@/dto/user-dto/user-dto';

export type GetUserProfileByIdStart = Record<PayloadName, any>;

export type GetUserProfileSuccess = Record<PayloadName, UserDto>;

export type UpdateMyProfile = Record<PayloadName, UserDto>;

export type GetAuthorListStart = Record<PayloadName, GetAuthorListDto>;

export type GetAuthorListSuccess = Record<PayloadName, PageDto<UserDto>>;

export type GetUserStatisticStart = Record<PayloadName, { id: number }>;

export type GetTopAuthorListStart = Record<PayloadName, GetAuthorListDto>;

export type UpdateAuthorList = Record<
  PayloadName,
  { authorId: number; newFollowerIds: number[] }
>;
