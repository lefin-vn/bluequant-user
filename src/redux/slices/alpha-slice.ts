import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaListScreen, AlphaListType } from '@/dto/alpha-dto/alpha.enum';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  CreateAlphaAction,
  GetAlphaPStatisticsSuccess,
} from '../actions/alpha-action';
import { RootState } from '../store';

export type IAlphaSlice = {
  paramsGetAlphaMarketplace: GetAlphaListDto;
  alphaMarketplace: PageDto<AlphaDto> | any;
  loadingGetAlphaList: boolean;
  alphaFavorite: number[];
  loadingGetAlphaFavorite: boolean;
  errorMessage?: string;
  updateSuccess?: boolean;
  screen?: AlphaListScreen;
};

const initialState: IAlphaSlice = {
  paramsGetAlphaMarketplace: {},
  loadingGetAlphaList: false,
  alphaMarketplace: {} as any,
  alphaFavorite: [],
  loadingGetAlphaFavorite: false,
};

const sliceName = 'alphaSlice';

const alphaSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getAllAlphaStart: (
      state: IAlphaSlice,
      {
        payload,
      }: {
        payload: {
          params: GetAlphaListDto;
          apiType: AlphaListType;
          screen?: AlphaListScreen;
        };
      }
    ) => {
      if (payload.screen && state?.screen !== payload.screen) {
        state.alphaMarketplace = {} as any;
        state.screen = payload.screen;
      }
      state.paramsGetAlphaMarketplace = payload.params;
      state.loadingGetAlphaList = true;
    },
    getAllAlphaSuccess: (
      state: IAlphaSlice,
      { payload }: GetAlphaPStatisticsSuccess
    ) => {
      state.alphaMarketplace = payload;
      state.loadingGetAlphaList = false;
    },
    getAllAlphaError: (state: IAlphaSlice, { payload }: ErrorAction) => {
      state.loadingGetAlphaList = false;
    },
    createAlpha: (state: IAlphaSlice, { payload }: CreateAlphaAction) => {
      state.loadingGetAlphaList = true;
    },
    createAlphaSuccess: (
      state: IAlphaSlice,
      { payload }: CreateAlphaAction
    ) => {
      state.loadingGetAlphaList = false;
    },
    getAlphaFavoriteStart: (state: IAlphaSlice) => {
      state.loadingGetAlphaFavorite = true;
    },
    getAlphaFavoriteSuccess: (
      state: IAlphaSlice,
      { payload }: { payload: number[] }
    ) => {
      state.alphaFavorite = payload;
      state.loadingGetAlphaFavorite = false;
    },
    getAlphaFavoriteError: (state: IAlphaSlice, { payload }: ErrorAction) => {
      state.loadingGetAlphaFavorite = false;
    },
  },
});

export const getAlphaSlice = (state: RootState): IAlphaSlice =>
  state[sliceName];

export const {
  getAllAlphaStart,
  getAllAlphaSuccess,
  getAllAlphaError,
  createAlpha,
  createAlphaSuccess,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAlphaFavoriteError,
} = alphaSlice.actions;

export default alphaSlice.reducer;
