import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import { ALPHA_LIST_TYPE } from '@/dto/alpha-dto/alpha.enum';
import {
  CreateAlphaAction,
  GetAlphaPStatisticsStart,
  GetAlphaPStatisticsSuccess,
} from '../actions/alpha-action';
import { RootState } from '../store';

export type IAlphaSlice = {
  paramsGetAlphaMarketplace: GetAlphaListDto;
  alphaMarketplace: PageDto<AlphaDto> | any;
  loadingGetAlphaPStatsList: boolean;
  alphaFavorite: number[];
  loadingGetAlphaFavorite: boolean;
  errorMessage?: string;
  updateSuccess?: boolean;
};

const initialState: IAlphaSlice = {
  paramsGetAlphaMarketplace: {},
  loadingGetAlphaPStatsList: false,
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
      state.loadingGetAlphaPStatsList = true;
    },
    getAlphaPStatsSuccess: (
      state: IAlphaSlice,
      { payload }: GetAlphaPStatisticsSuccess
    ) => {
      state.alphaMarketplace = payload;
      state.loadingGetAlphaPStatsList = false;
    },
    getAlphaPStatsError: (state: IAlphaSlice, { payload }: ErrorAction) => {
      state.loadingGetAlphaPStatsList = false;
    },
    createAlpha: (state: IAlphaSlice, { payload }: CreateAlphaAction) => {
      state.loadingGetAlphaPStatsList = true;
    },
    createAlphaSuccess: (
      state: IAlphaSlice,
      { payload }: CreateAlphaAction
    ) => {
      state.loadingGetAlphaPStatsList = false;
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
  getAlphaPStatsSuccess,
  getAlphaPStatsError,
  createAlpha,
  createAlphaSuccess,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAlphaFavoriteError,
} = alphaSlice.actions;

export default alphaSlice.reducer;
