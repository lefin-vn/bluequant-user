import { PayloadName } from '@/dto/common.dto';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import {
  IUserBotBtn,
  IUserCreatedBotBtn,
} from '@/interface/user-interface/user-bot-btn-interface';
import { IUserFavoriteBtn } from '@/interface/user-interface/user-favorite-btn-interface';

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
