import { alphaRequest } from '@/request/alpha.request';
import { delay, put, takeLatest } from 'redux-saga/effects';
import { GetAlphaPStatisticsStart } from '../actions/alpha-action';
import {
  getAlphaPStatsError,
  getAlphaPStatsStart,
  getAlphaPStatsSuccess,
} from '../slices/alpha-slice';

function* watchGetAlphaPStats({ payload }: GetAlphaPStatisticsStart) {
  try {
    const response = yield alphaRequest.marketplace(payload);
    yield delay(500);
    yield put(getAlphaPStatsSuccess(response));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}

export default function* alphaSaga() {
  yield takeLatest(getAlphaPStatsStart, watchGetAlphaPStats);
}
