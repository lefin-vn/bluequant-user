import { createSlice } from '@reduxjs/toolkit';
import {
  UserAlphaAction,
  UserBotAction,
  UserFavoriteAction,
} from '../actions/user-tab-action';
import { RootState } from '../store';
import {
  IUserBotBtn,
  IUserCreatedBotBtn,
} from '@/interface/user-interface/user-bot-btn-interface';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import { IUserFavoriteBtn } from '@/interface/user-interface/user-favorite-btn-interface';

export type IUserTabSlice = {
  userBotBtn: IUserBotBtn;
  userCreatedBotBtn: IUserCreatedBotBtn;
  userAlphaBtn: IUserAlphaBtn;
  userFavoriteBtn: IUserFavoriteBtn;
};

const initialState: IUserTabSlice = {
  userBotBtn: IUserBotBtn.CREATED_BOT,
  userCreatedBotBtn: IUserCreatedBotBtn.REGULAR_BOT,
  userAlphaBtn: IUserAlphaBtn.CREATED_ALPHA,
  userFavoriteBtn: IUserFavoriteBtn.AUTHOR,
};

const sliceName = 'userTabSlice';

const userTabSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    changeBotBtn: (state: IUserTabSlice, { payload }: UserBotAction) => {
      state.userBotBtn = payload.userBotBtn;
      state.userCreatedBotBtn = payload.userCreatedBotBtn;
    },
    changeAlphaBtn: (state: IUserTabSlice, { payload }: UserAlphaAction) => {
      state.userAlphaBtn = payload.userAlphaBtn;
    },
    changeFavoriteBtn: (
      state: IUserTabSlice,
      { payload }: UserFavoriteAction
    ) => {
      state.userFavoriteBtn = payload.userFavoriteBtn;
    },
  },
});

export const getUserTabSlice = (state: RootState): IUserTabSlice =>
  state[sliceName];
export const { changeBotBtn, changeAlphaBtn, changeFavoriteBtn } =
  userTabSlice.actions;

export default userTabSlice.reducer;
