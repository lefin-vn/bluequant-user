import { botAuthRequest, botRequest } from '@/request/bot.request';
import { put, takeLatest } from 'redux-saga/effects';
import {
  GetBotPStatisticsStart,
  GetBotTransactionStart,
} from '../actions/bot-action';
import {
  getBotPStatsError,
  getBotPStatsStart,
  getBotPStatsSuccess,
  getBotTransactionStart,
  getBotTransactionSuccess,
} from '../slices/bot-slice';

function* watchGetBotPStats({ payload }: GetBotPStatisticsStart) {
  try {
    const response = yield botRequest.getAll(payload);
    yield put(getBotPStatsSuccess(response));
  } catch (error: any) {
    yield put(getBotPStatsError(error));
  }
}

function* watchGetBotTransactionStart({ payload }: GetBotTransactionStart) {
  try {
    const response = yield botAuthRequest.getBotTransaction(payload);
    yield put(getBotTransactionSuccess(response));
  } catch (error: any) {
    yield put(getBotPStatsError(error));
  }
}

export default function* botSaga() {
  yield takeLatest(getBotPStatsStart, watchGetBotPStats);
  yield takeLatest(getBotTransactionStart, watchGetBotTransactionStart);
}
