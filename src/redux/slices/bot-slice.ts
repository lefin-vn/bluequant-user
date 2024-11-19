import {
  BotAlgorithm,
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
  SET_COMPOSITION = 'SET_COMPOSITION',
}

export enum UpdateBotState {
  UPDATE_LIST_ALPHAS = 'UPDATE_LIST_ALPHAS',
  ADD_MORE_ALPHA = 'ADD_MORE_ALPHA',
  SET_COMPOSITION = 'SET_COMPOSITION',
}

export type IBotSlice = {
  paramsGetBotList: GetBotPStatisticsDto;
  botList: PageDto<BotDto>;
  loadingGetBotList: boolean;
  createBotState: CreateBotState;
  updateBotState: UpdateBotState;
  algorithms: BotAlgorithm[];
  botTransactions: PageDto<BotUserStatistics>;
  paramsGetBotTransaction: GetBotTransactionDto;
  botTemporaries: BotDto[];
};

const initialState: IBotSlice = {
  paramsGetBotList: {},
  loadingGetBotList: false,
  botList: {} as any,
  createBotState: CreateBotState.SELECT_ALPHAS,
  updateBotState: UpdateBotState.UPDATE_LIST_ALPHAS,
  algorithms: [],
  botTransactions: {} as any,
  paramsGetBotTransaction: {},
  botTemporaries: [],
};

const sliceName = 'botSlice';

const botSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getBotListStart: (
      state: IBotSlice,
      { payload }: GetBotPStatisticsStart
    ) => {
      state.paramsGetBotList = payload;
      state.loadingGetBotList = true;
    },
    getBotListSuccess: (
      state: IBotSlice,
      { payload }: GetBotPStatisticsSuccess
    ) => {
      state.botList = payload;
      state.loadingGetBotList = false;
    },
    getBotListError: (state: IBotSlice, { payload }: ErrorAction) => {
      state.loadingGetBotList = false;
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
      state.loadingGetBotList = true;
      state.paramsGetBotTransaction = payload;
    },
    getBotTransactionSuccess: (
      state: IBotSlice,
      { payload }: GetBotTransactionSuccess
    ) => {
      state.loadingGetBotList = false;
      state.botTransactions = payload;
    },
    getBotTemporariesStart: (state: IBotSlice, { payload }) => {
      state.loadingGetBotList = true;
    },
    getBotTemporariesSuccess: (state: IBotSlice, { payload }) => {
      state.loadingGetBotList = false;
      state.botTemporaries = payload;
    },
  },
});

export const getBotSlice = (state: RootState): IBotSlice => state[sliceName];

export const {
  getBotListStart,
  getBotListSuccess,
  getBotListError,
  updateCreateBotState,
  changeUpdateBotState,
  getAlgorithms,
  getBotTransactionStart,
  getBotTransactionSuccess,
  getBotTemporariesStart,
  getBotTemporariesSuccess,
} = botSlice.actions;

export default botSlice.reducer;
