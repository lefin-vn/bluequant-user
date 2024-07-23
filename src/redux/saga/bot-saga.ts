import { botAuthRequest, botRequest } from '@/request/bot.request';
import { put, takeLatest } from 'redux-saga/effects';
import { GetBotPStatisticsStart } from '../actions/bot-action';
import {
  getBotPStatsError,
  getBotPStatsStart,
  getBotPStatsSuccess,
} from '../slices/bot-slice';

function* watchGetBotPStats({ payload }: GetBotPStatisticsStart) {
  try {
    const response = yield botRequest.getAll(payload);
    yield put(getBotPStatsSuccess(response));
  } catch (error: any) {
    yield put(getBotPStatsError(error));
  }
}

export default function* botSaga() {
  yield takeLatest(getBotPStatsStart, watchGetBotPStats);
}
