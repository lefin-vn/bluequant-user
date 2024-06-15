import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaPStatisticsDto } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  GetAlphaPStatisticsStart,
  GetAlphaPStatisticsSuccess,
} from '../actions/alpha-action';
import { RootState } from '../store';

export type IAlphaSlice = {
  paramsGetAlphaMarketplace: GetAlphaPStatisticsDto;
  alphaMarketplace: PageDto<AlphaPerformanceDto>;
  loadingGetAlphaPStatsList: boolean;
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
    getAlphaPStatsStart: (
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
  },
});

export const getAlphaSlice = (state: RootState): IAlphaSlice =>
  state[sliceName];

export const {
  getAlphaPStatsStart,
  getAlphaPStatsSuccess,
  getAlphaPStatsError,
} = alphaSlice.actions;

export default alphaSlice.reducer;
