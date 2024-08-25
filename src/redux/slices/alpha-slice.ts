import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { ALPHA_LIST_TYPE } from '@/dto/alpha-dto/alpha.enum';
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
      }: { payload: { params: GetAlphaListDto; apiType: ALPHA_LIST_TYPE } }
    ) => {
      state.paramsGetAlphaMarketplace = payload.params;
      state.loadingGetAlphaList = true;
    },
    getAlphaListSuccess: (
      state: IAlphaSlice,
      { payload }: GetAlphaPStatisticsSuccess
    ) => {
      state.alphaMarketplace = payload;
      state.loadingGetAlphaList = false;
    },
    getAlphaListError: (state: IAlphaSlice, { payload }: ErrorAction) => {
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
  getAlphaListSuccess,
  getAlphaListError,
  createAlpha,
  createAlphaSuccess,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAlphaFavoriteError,
} = alphaSlice.actions;

export default alphaSlice.reducer;
