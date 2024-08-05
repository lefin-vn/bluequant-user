import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { put, takeLatest } from 'redux-saga/effects';
import { GetAlphaPStatisticsStart } from '../actions/alpha-action';
import {
  getAlphaFavoriteError,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
} from '../slices/alpha-favorite-slice';
import {
  getAllAlphaStart,
  getAlphaPStatsError,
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

function* watchGetFavoriteAlpha() {
  try {
    const response = yield alphaAuthRequest.favoriteAlpha();
    yield put(getAlphaFavoriteSuccess(response));
  } catch (error: any) {
    yield put(getAlphaFavoriteError(error));
  }
}

export default function* alphaSaga() {
  yield takeLatest(getAllAlphaStart, watchGetAlphaPStats);
  yield takeLatest(getAlphaFavoriteStart, watchGetFavoriteAlpha);
}
