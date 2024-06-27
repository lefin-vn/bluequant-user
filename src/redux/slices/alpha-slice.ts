import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsDto } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  CreateAlpha,
  GetAlphaPStatisticsStart,
  GetAlphaPStatisticsSuccess,
} from '../actions/alpha-action';
import { RootState } from '../store';

export type IAlphaSlice = {
  paramsGetAlphaMarketplace: GetAlphaPStatisticsDto;
  alphaMarketplace: PageDto<AlphaPerformanceDto> | any;
  loadingGetAlphaPStatsList: boolean;
  errorMessage?: string;
  updateSuccess?: boolean;
  encodeBuyAlpha?: string;
};

const initialState: IAlphaSlice = {
  paramsGetAlphaMarketplace: {},
  loadingGetAlphaPStatsList: false,
  alphaMarketplace: {} as any,
  errorMessage: undefined,
  updateSuccess: false,
  encodeBuyAlpha: undefined,
};

const sliceName = 'alphaSlice';

const alphaSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getAllAlphaStart: (
      state: IAlphaSlice,
      { payload }: GetAlphaPStatisticsStart
    ) => {
      state.paramsGetAlphaMarketplace = payload;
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
      state.errorMessage = payload.data.message;
    },
    createAlpha: (state: IAlphaSlice, { payload }: CreateAlpha) => {
      state.loadingGetAlphaPStatsList = true;
    },
    createAlphaSuccess: (state: IAlphaSlice, { payload }: CreateAlpha) => {
      state.loadingGetAlphaPStatsList = false;
      state.updateSuccess = true;
    },
    clearNotification: (state: IAlphaSlice) => {
      state.errorMessage = undefined;
      state.updateSuccess = false;
      state.loadingGetAlphaPStatsList = false;
    },
    getEncodeByAlpha: (state: IAlphaSlice, { payload }: { payload: any }) => {
      state.loadingGetAlphaPStatsList = true;
    },
    getEncodeByAlphaSuccess: (state: IAlphaSlice, { payload }: any) => {
      state.loadingGetAlphaPStatsList = false;
      // state.encodeBuyAlpha = payload;
      state.updateSuccess = true;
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
  clearNotification,
  getEncodeByAlpha,
  getEncodeByAlphaSuccess,
} = alphaSlice.actions;

export default alphaSlice.reducer;
