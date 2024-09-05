import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { put, takeLatest } from 'redux-saga/effects';
import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { AlphaListType } from '@/dto/alpha-dto/alpha.enum';
import {
  getAllAlphaStart,
  getAlphaFavoriteError,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAllAlphaError,
  getAllAlphaSuccess,
} from '../slices/alpha-slice';

function* watchGetAlphaList({
  payload,
}: {
  payload: { params: GetAlphaListDto; apiType: AlphaListType };
}) {
  try {
    let response;
    if (payload.apiType === AlphaListType.FAVORITE) {
      response = yield alphaAuthRequest.getFavoriteAlphaList(payload.params);
    } else {
      response = yield alphaRequest.marketplace(payload.params);
    }
    yield put(getAllAlphaSuccess(response));
  } catch (error: any) {
    yield put(getAllAlphaError(error));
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
  yield takeLatest(getAllAlphaStart, watchGetAlphaList);
  yield takeLatest(getAlphaFavoriteStart, watchGetFavoriteAlpha);
}
