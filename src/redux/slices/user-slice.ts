import { ErrorAction } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { UpdateMyProfile } from '@/redux/actions/user-action';
import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

export type IUserSlice = {
  loadingLogin?: boolean;
  loadingGetMyProfile?: boolean;
  myProfile?: UserDto;
  errorMessage?: string;
  updateSuccess?: boolean;
};

const initialState: IUserSlice = {
  loadingLogin: false,
  loadingGetMyProfile: false,
  myProfile: undefined,
  errorMessage: undefined,
  updateSuccess: false,
};

const sliceName = 'userSlice';

const userSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getMyProfileStart: (state: IUserSlice) => {
      state.loadingGetMyProfile = true;
    },
    getMyProfileSuccess: (
      state: IUserSlice,
      { payload }: { payload: UserDto }
    ) => {
      state.loadingGetMyProfile = false;
      state.myProfile = payload;
      state.errorMessage = undefined;
    },
    getMyProfileError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingGetMyProfile = false;
    },
  },
});

export const getUserSlice = (state: RootState): IUserSlice => state[sliceName];

export const { getMyProfileStart, getMyProfileSuccess, getMyProfileError } =
  userSlice.actions;

export default userSlice.reducer;
