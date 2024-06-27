import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { put, takeLatest } from 'redux-saga/effects';
import { CreateAlpha, GetAlphaPStatisticsStart } from '../actions/alpha-action';
import {
  createAlpha,
  createAlphaSuccess,
  getAlphaPStatsError,
  getAllAlphaStart,
  getAlphaPStatsSuccess,
  getEncodeByAlpha,
  getEncodeByAlphaSuccess,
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
    yield put(getAllAlphaStart(payload.params));
  } catch (error: any) {
    yield put(getAlphaPStatsError(error));
  }
}

// function* watchGetEncodeByAlpha({ payload }: any) {
//   console.log('payload', payload);
//   try {
//     const response = yield alphaAuthRequest.encodeBuyAlpha(payload);
//     yield put(getEncodeByAlphaSuccess(response));
//   } catch (error: any) {
//     yield put(getAlphaPStatsError(error));
//   }
// }
export default function* alphaSaga() {
  yield takeLatest(getAllAlphaStart, watchGetAlphaPStats);
  yield takeLatest(createAlpha, watchCreateAlpha);
  // yield takeLatest(getEncodeByAlpha, watchGetEncodeByAlpha);
}
