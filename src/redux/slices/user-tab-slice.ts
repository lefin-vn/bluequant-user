import {
  IUserBotBtn,
  IUserCreatedBotBtn,
  IUserFavoriteBtn,
} from '@/dto/user-dto/enum';
import { createSlice } from '@reduxjs/toolkit';
import { UserBotAction, UserFavoriteAction } from '../actions/user-tab-action';
import { RootState } from '../store';

export type IUserTabSlice = {
  userBotBtn: IUserBotBtn;
  userCreatedBotBtn: IUserCreatedBotBtn;
  userFavoriteBtn: IUserFavoriteBtn;
};

const initialState: IUserTabSlice = {
  userBotBtn: IUserBotBtn.CREATED_BOT,
  userCreatedBotBtn: IUserCreatedBotBtn.REGULAR_BOT,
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
    // changeAlphaBtn: (state: IUserTabSlice, { payload }: UserAlphaAction) => {
    //   state.userAlphaBtn = payload.userAlphaBtn;
    // },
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

export const { changeBotBtn, changeFavoriteBtn } = userTabSlice.actions;

export default userTabSlice.reducer;
