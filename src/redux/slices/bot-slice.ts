import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import {
  ChangeAlphasChecked,
  ChangUpdateBotState,
  GetBotPStatisticsStart,
  GetBotPStatisticsSuccess,
  UpdateCreateBotState,
} from '../actions/bot-action';
import { RootState } from '../store';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';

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
  botPStatsList: PageDto<BotPStatisticDto>;
  loadingGetBotPStatsList: boolean;
  createBotState: CreateBotState;
  updateBotState: UpdateBotState;
  alphasChecked: AlphaDto[];
};

const initialState: IBotSlice = {
  paramsGetBotPStatsList: {},
  loadingGetBotPStatsList: false,
  botPStatsList: {} as any,
  createBotState: CreateBotState.SELECT_ALPHAS,
  updateBotState: UpdateBotState.UPDATE_LIST_ALPHAS,
  alphasChecked: [],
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
    changeAlphasChecked: (
      state: IBotSlice,
      { payload }: ChangeAlphasChecked
    ) => {
      state.alphasChecked = payload;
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
  changeAlphasChecked,
} = botSlice.actions;

export default botSlice.reducer;
