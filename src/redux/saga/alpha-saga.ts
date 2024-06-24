import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { put, takeLatest } from 'redux-saga/effects';
import { CreateAlpha, GetAlphaPStatisticsStart } from '../actions/alpha-action';
import {
  createAlpha,
  createAlphaSuccess,
  getAlphaPStatsError,
  getAlphaPStatsStart,
  getAlphaPStatsSuccess,
} from '../slices/alpha-slice';

function* watchGetAlphaPStats({ payload }: GetAlphaPStatisticsStart) {
  try {
    const response = yield alphaRequest.marketplace(payload);
    yield put(getAlphaPStatsSuccess(response));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}
function* watchCreateAlpha({ payload }: CreateAlpha) {
  try {
    const response = yield alphaAuthRequest.create(payload.data);
    yield put(createAlphaSuccess(response));
    yield put(getAlphaPStatsStart(payload.params));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}

export default function* alphaSaga() {
  yield takeLatest(getAlphaPStatsStart, watchGetAlphaPStats);
  yield takeLatest(createAlpha, watchCreateAlpha);
}
