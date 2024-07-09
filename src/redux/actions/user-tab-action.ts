import { PayloadName } from '@/dto/common.dto';
import {
  IUserAlphaBtn,
  IUserBotBtn,
  IUserCreatedBotBtn,
  IUserFavoriteBtn,
} from '@/dto/user-dto/enum';

export type UserBotAction = Record<
  PayloadName,
  { userBotBtn: IUserBotBtn; userCreatedBotBtn: IUserCreatedBotBtn }
>;

export type UserAlphaAction = Record<
  PayloadName,
  { userAlphaBtn: IUserAlphaBtn }
>;

export type UserFavoriteAction = Record<
  PayloadName,
  { userFavoriteBtn: IUserFavoriteBtn }
>;
