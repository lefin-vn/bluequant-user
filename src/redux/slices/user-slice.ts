import { ErrorAction } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  GetUserProfileByIdStart,
  GetUserProfileSuccess,
  UpdateUserProfile,
} from '@/redux/actions/user-action';
import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

export type IUserSlice = {
  userInfo: UserDto;
  loadingGetUserProfile: boolean;
  loadingLogin: boolean;
};

const initialState: IUserSlice = {
  userInfo: {} as any,
  loadingGetUserProfile: false,
  loadingLogin: false,
};

const sliceName = 'userSlice';

const userSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getUserProfileByIdStart: (
      state: IUserSlice,
      { payload }: GetUserProfileByIdStart
    ) => {
      state.loadingGetUserProfile = true;
    },
    getUserProfileSuccess: (
      state: IUserSlice,
      { payload }: GetUserProfileSuccess
    ) => {
      state.userInfo = payload;
      state.loadingGetUserProfile = false;
    },
    getUserProfileError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingGetUserProfile = false;
    },
    updateUserProfile: (state: IUserSlice, { payload }: UpdateUserProfile) => {
      state.loadingGetUserProfile = true;
    },
  },
});

export const getUserSlice = (state: RootState): IUserSlice => state[sliceName];

export const {
  getUserProfileByIdStart,
  getUserProfileSuccess,
  getUserProfileError,
  updateUserProfile,
} = userSlice.actions;

export default userSlice.reducer;
