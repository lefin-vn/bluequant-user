import { alphaRequest } from '@/request/alpha.request';
import { delay, put, takeLatest } from 'redux-saga/effects';
import { CreateAlpha, GetAlphaPStatisticsStart } from '../actions/alpha-action';
import {
  getAlphaPStatsError,
  getAlphaPStatsStart,
  getAlphaPStatsSuccess,
  createAlpha,
  createAlphaSuccess,
} from '../slices/alpha-slice';
import { alphaAuthRequest } from '@/request/alpha.request';

function* watchGetAlphaPStats({ payload }: GetAlphaPStatisticsStart) {
  try {
    const response = yield alphaRequest.marketplace(payload);
    yield delay(500);
    yield put(getAlphaPStatsSuccess(response));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}
function* watchCreateAlpha({ payload }: CreateAlpha) {
  try {
    const response = yield alphaAuthRequest.create(payload);
    yield delay(500);
    yield put(createAlphaSuccess(response));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}

export default function* alphaSaga() {
  yield takeLatest(getAlphaPStatsStart, watchGetAlphaPStats);
  yield takeLatest(createAlpha, watchCreateAlpha);
}
