import botRequest from '@/request/bot.request';
import { delay, put, takeLatest } from 'redux-saga/effects';
import { GetBotPStatisticsStart } from '../actions/bot-action';
import {
  getBotPStatsError,
  getBotPStatsStart,
  getBotPStatsSuccess,
} from '../slices/bot-slice';

function* watchGetBotPStats({ payload }: GetBotPStatisticsStart) {
  try {
    const response = yield botRequest.getPStatistics(payload);
    yield delay(500);
    yield put(getBotPStatsSuccess(response));
  } catch (error: any) {
    yield put(getBotPStatsError(error));
  }
}

export default function* botSaga() {
  yield takeLatest(getBotPStatsStart, watchGetBotPStats);
}
