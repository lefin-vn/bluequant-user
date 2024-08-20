import { BotAlgorithm } from '@/dto/algorithm';
import {
  BotDto,
  GetBotPStatisticsDto,
  GetBotTransactionDto,
} from '@/dto/bot-dto/bot-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  ChangUpdateBotState,
  GetAlgorithm,
  GetBotPStatisticsStart,
  GetBotPStatisticsSuccess,
  GetBotTransactionStart,
  GetBotTransactionSuccess,
  UpdateCreateBotState,
} from '../actions/bot-action';
import { RootState } from '../store';
import { BotUserStatistics } from './../../dto/bot-dto/bot-dto';

export enum CreateBotState {
  SELECT_ALPHAS = 'SELECT_ALPHAS',
  FORM_INPUT = 'FORM_INPUT',
}

export enum UpdateBotState {
  UPDATE_LIST_ALPHAS = 'UPDATE_LIST_ALPHAS',
  ADD_MORE_ALPHA = 'ADD_MORE_ALPHA',
}

export type IBotSlice = {
  paramsGetBotPStatsList: GetBotPStatisticsDto;
  botPStatsList: PageDto<BotDto>;
  loadingGetBotPStatsList: boolean;
  createBotState: CreateBotState;
  updateBotState: UpdateBotState;
  algorithms: BotAlgorithm[];
  botTransactions: PageDto<BotUserStatistics>;
  paramsGetBotTransaction: GetBotTransactionDto;
};

const initialState: IBotSlice = {
  paramsGetBotPStatsList: {},
  loadingGetBotPStatsList: false,
  botPStatsList: {} as any,
  createBotState: CreateBotState.SELECT_ALPHAS,
  updateBotState: UpdateBotState.UPDATE_LIST_ALPHAS,
  algorithms: [],
  botTransactions: {} as any,
  paramsGetBotTransaction: {},
};

const sliceName = 'botSlice';

const botSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getBotPStatsStart: (
      state: IBotSlice,
      { payload }: GetBotPStatisticsStart
    ) => {
      state.paramsGetBotPStatsList = payload;
      state.loadingGetBotPStatsList = true;
    },
    getBotPStatsSuccess: (
      state: IBotSlice,
      { payload }: GetBotPStatisticsSuccess
    ) => {
      state.botPStatsList = payload;
      state.loadingGetBotPStatsList = false;
    },
    getBotPStatsError: (state: IBotSlice, { payload }: ErrorAction) => {
      state.loadingGetBotPStatsList = false;
    },
    updateCreateBotState: (
      state: IBotSlice,
      { payload }: UpdateCreateBotState
    ) => {
      state.createBotState = payload;
    },
    changeUpdateBotState: (
      state: IBotSlice,
      { payload }: ChangUpdateBotState
    ) => {
      state.updateBotState = payload;
    },
    getAlgorithms: (state: IBotSlice, { payload }: GetAlgorithm) => {
      state.algorithms = payload;
    },
    getBotTransactionStart: (
      state: IBotSlice,
      { payload }: GetBotTransactionStart
    ) => {
      state.loadingGetBotPStatsList = true;
      state.paramsGetBotTransaction = payload;
    },
    getBotTransactionSuccess: (
      state: IBotSlice,
      { payload }: GetBotTransactionSuccess
    ) => {
      state.loadingGetBotPStatsList = false;
      state.botTransactions = payload;
    },
  },
});

export const getBotSlice = (state: RootState): IBotSlice => state[sliceName];

export const {
  getBotPStatsStart,
  getBotPStatsSuccess,
  getBotPStatsError,
  updateCreateBotState,
  changeUpdateBotState,
  getAlgorithms,
  getBotTransactionStart,
  getBotTransactionSuccess,
} = botSlice.actions;

export default botSlice.reducer;
