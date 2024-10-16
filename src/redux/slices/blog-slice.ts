import { IBlogDto, SearchBlogDto } from '@/dto/blog/blog';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import { getPersistConfig } from '../storage';
import { RootState } from '../store';

export type IBlogSlice = {
  paramsGetBlogList: SearchBlogDto;
  loadingBlogList: boolean;
  blogList?: PageDto<IBlogDto>;
  blog?: IBlogDto;
  isSaveChanged?: boolean;
};

const initialState: IBlogSlice = {
  paramsGetBlogList: {},
  loadingBlogList: false,
  blogList: {} as any,
  blog: {} as any,
  isSaveChanged: false,
};

const sliceName = 'blogSlice';

const blogSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getBlogStart: (
      state: IBlogSlice,
      { payload }: { payload: SearchBlogDto }
    ) => {
      state.loadingBlogList = true;
      state.paramsGetBlogList = payload;
    },
    getBlogSuccess: (
      state: IBlogSlice,
      { payload }: { payload: PageDto<IBlogDto> }
    ) => {
      state.loadingBlogList = false;
      state.blogList = payload;
    },
    getBlogError: (state: IBlogSlice, { payload }: ErrorAction) => {
      state.loadingBlogList = false;
    },

    updateBlogState: (
      state: IBlogSlice,
      { payload }: { payload: IBlogDto }
    ) => {
      state.blog = payload;
    },

    updateBlogStart: (
      state: IBlogSlice,
      { payload }: { payload: IBlogDto }
    ) => {
      state.loadingBlogList = true;
      state.isSaveChanged = true;
      state.blog = payload;
    },

    updateBlogSuccess: (
      state: IBlogSlice,
      { payload }: { payload: IBlogDto }
    ) => {
      state.loadingBlogList = false;
      state.blog = payload;
      state.isSaveChanged = false;
    },

    updateBlogError: (state: IBlogSlice, { payload }: ErrorAction) => {
      state.loadingBlogList = false;
      state.isSaveChanged = false;
    },
  },
});

export const getBlogSlice = (state: RootState): IBlogSlice => state[sliceName];

export const {
  getBlogStart,
  getBlogSuccess,
  getBlogError,
  updateBlogStart,
  updateBlogSuccess,
  updateBlogError,
  updateBlogState,
} = blogSlice.actions;

export default persistReducer(
  getPersistConfig(sliceName, { whitelist: ['blog'] }),
  blogSlice.reducer
);
