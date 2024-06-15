import { ErrorAction } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  GetUserInforByUserIdStart,
  GetUserInfoSuccess,
} from '@/redux/actions/user-action';

export type IUserSlice = {
  userInfo: UserDto;
  loadingGetUserInfo: boolean;
};

const initialState: IUserSlice = {
  userInfo: {} as any,
  loadingGetUserInfo: false,
};

const sliceName = 'userSlice';

const userSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getUserInforByUserIdStart: (
      state: IUserSlice,
      { payload }: GetUserInforByUserIdStart
    ) => {
      state.loadingGetUserInfo = true;
    },
    getUserInfoSuccess: (
      state: IUserSlice,
      { payload }: GetUserInfoSuccess
    ) => {
      state.userInfo = payload;
      state.loadingGetUserInfo = false;
    },
    getUserInfoError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingGetUserInfo = false;
    },
  },
});

export const getUserSlice = (state: RootState): IUserSlice => state[sliceName];

export const {
  getUserInforByUserIdStart,
  getUserInfoSuccess,
  getUserInfoError,
} = userSlice.actions;

export default userSlice.reducer;
