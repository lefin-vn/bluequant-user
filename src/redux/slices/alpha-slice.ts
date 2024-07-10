import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  CreateAlpha,
  GetAlphaPStatisticsStart,
  GetAlphaPStatisticsSuccess,
} from '../actions/alpha-action';
import { RootState } from '../store';

export type IAlphaSlice = {
  paramsGetAlphaMarketplace: GetAlphaListDto;
  alphaMarketplace: PageDto<AlphaPerformanceDto> | any;
  loadingGetAlphaPStatsList: boolean;
  errorMessage?: string;
  updateSuccess?: boolean;
};

const initialState: IAlphaSlice = {
  paramsGetAlphaMarketplace: {},
  loadingGetAlphaPStatsList: false,
  alphaMarketplace: {} as any,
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
    },
    createAlpha: (state: IAlphaSlice, { payload }: CreateAlpha) => {
      state.loadingGetAlphaPStatsList = true;
    },
    createAlphaSuccess: (state: IAlphaSlice, { payload }: CreateAlpha) => {
      state.loadingGetAlphaPStatsList = false;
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
} = alphaSlice.actions;

export default alphaSlice.reducer;
