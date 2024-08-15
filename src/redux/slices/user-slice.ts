import { ErrorAction, PageDto } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  GetAuthorListStart,
  GetAuthorListSuccess,
  UpdateAuthorList,
} from '../actions/user-action';
import { RootState } from '../store';
const set = require('lodash.set');

export type IUserSlice = {
  loadingLogin?: boolean;
  loadingGetMyProfile?: boolean;
  myProfile?: UserDto;
  errorMessage?: string;
  updateSuccess?: boolean;
  authorList?: PageDto<UserDto>;
  loadingAuthorList?: boolean;
  paramsGetAuthorList?: any;
};

const initialState: IUserSlice = {
  loadingLogin: false,
  loadingGetMyProfile: false,
  myProfile: undefined,
  errorMessage: undefined,
  updateSuccess: false,
  authorList: {} as any,
  loadingAuthorList: false,
  paramsGetAuthorList: {},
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
    getAuthorListStart: (
      state: IUserSlice,
      { payload }: GetAuthorListStart
    ) => {
      state.paramsGetAuthorList = payload;
      state.loadingAuthorList = true;
    },
    getAuthorListSuccess: (
      state: IUserSlice,
      { payload }: GetAuthorListSuccess
    ) => {
      state.loadingAuthorList = false;
      state.authorList = payload;
    },
    getAuthorListError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingAuthorList = false;
    },
    updateAuthorList: (state: IUserSlice, { payload }: UpdateAuthorList) => {
      const newAuthorListData = state.authorList?.data?.map((item) => {
        if (item.id === payload.authorId && item.userFavorite)
          set(item.userFavorite, 'followerIds', payload.newFollowerIds);
        return item;
      });
      if (!!newAuthorListData?.length && state.authorList)
        state.authorList.data = newAuthorListData;
    },
  },
});

export const getUserSlice = (state: RootState): IUserSlice => state[sliceName];

export const {
  getMyProfileStart,
  getMyProfileSuccess,
  getMyProfileError,
  getAuthorListStart,
  getAuthorListSuccess,
  getAuthorListError,
  updateAuthorList,
} = userSlice.actions;

export default userSlice.reducer;
