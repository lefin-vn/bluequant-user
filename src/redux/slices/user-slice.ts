import { ErrorAction, PageDto } from '@/dto/common.dto';
import {
  TopAuthorDto,
  UserDto,
  UserStatisticDto,
} from '@/dto/user-dto/user-dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  GetAuthorListStart,
  GetAuthorListSuccess,
  GetTopAuthorListStart,
  GetUserProfileSuccess,
  GetUserStatisticStart,
  UpdateAuthorList,
} from '../actions/user-action';
import { RootState } from '../store';

export type IUserSlice = {
  loadingLogin?: boolean;
  loadingGetMyProfile?: boolean;
  myProfile?: UserDto;
  errorMessage?: string;
  updateSuccess?: boolean;
  authorList?: PageDto<UserDto>;
  topAuthorList?: PageDto<TopAuthorDto>;
  loadingAuthorList?: boolean;
  loadingTopAuthorList?: boolean;
  paramsGetAuthorList?: any;
  paramsGetTopAuthorList?: any;
  statistic?: UserStatisticDto;
};

const initialState: IUserSlice = {
  loadingLogin: false,
  loadingGetMyProfile: false,
  myProfile: undefined,
  errorMessage: undefined,
  updateSuccess: false,
  authorList: {} as any,
  topAuthorList: {} as any,
  loadingAuthorList: false,
  loadingTopAuthorList: false,
  paramsGetAuthorList: {},
  paramsGetTopAuthorList: {},
  statistic: {} as any,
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
      { payload }: GetUserProfileSuccess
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
    getTopAuthorListStart: (
      state: IUserSlice,
      { payload }: GetTopAuthorListStart
    ) => {
      state.paramsGetTopAuthorList = payload;
      state.loadingTopAuthorList = true;
    },
    getTopAuthorListSuccess: (
      state: IUserSlice,
      { payload }: { payload: PageDto<TopAuthorDto> }
    ) => {
      state.topAuthorList = payload;
      state.loadingTopAuthorList = false;
    },
    getAuthorListError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingAuthorList = false;
    },
    getTopAuthorListError: (state: IUserSlice, { payload }: ErrorAction) => {
      state.loadingTopAuthorList = false;
    },
    updateAuthorList: (state: IUserSlice, { payload }: UpdateAuthorList) => {
      const newAuthorListData = state.authorList?.data?.map((item) => {
        if (item.id === payload.authorId)
          item.userFavorite = {
            ...item.userFavorite,
            followerIds: payload.newFollowerIds,
          };
        return item;
      });
      if (!!newAuthorListData?.length && state.authorList)
        state.authorList.data = newAuthorListData;
    },
    getUserStatisticStart: (
      state: IUserSlice,
      { payload }: GetUserStatisticStart
    ) => {},
    getUserStatisticSuccess: (
      state: IUserSlice,
      { payload }: { payload: UserStatisticDto }
    ) => {
      state.statistic = payload;
    },
    getUserStatisticError: (
      state: IUserSlice,
      { payload }: { payload: ErrorAction }
    ) => {},
  },
});

export const getUserSlice = (state: RootState): IUserSlice => state[sliceName];

export const {
  getMyProfileStart,
  getMyProfileSuccess,
  getMyProfileError,
  getAuthorListStart,
  getTopAuthorListStart,
  getAuthorListSuccess,
  getTopAuthorListSuccess,
  getAuthorListError,
  getTopAuthorListError,
  updateAuthorList,
  getUserStatisticStart,
  getUserStatisticSuccess,
  getUserStatisticError,
} = userSlice.actions;

export default userSlice.reducer;
