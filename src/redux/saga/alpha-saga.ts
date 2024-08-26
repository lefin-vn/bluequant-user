import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { put, takeLatest } from 'redux-saga/effects';
import { GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { ALPHA_LIST_TYPE } from '@/dto/alpha-dto/alpha.enum';
import {
  getAllAlphaStart,
  getAlphaFavoriteError,
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAlphaListError,
  getAlphaListSuccess,
} from '../slices/alpha-slice';

function* watchGetAlphaList({
  payload,
}: {
  payload: { params: GetAlphaListDto; apiType: ALPHA_LIST_TYPE };
}) {
  try {
    let response;
    if (payload.apiType === ALPHA_LIST_TYPE.FAVORITE) {
      response = yield alphaAuthRequest.getFavoriteAlphaList(payload.params);
    } else {
      response = yield alphaRequest.marketplace(payload.params);
    }
    yield put(getAlphaListSuccess(response));
  } catch (error: any) {
    yield put(getAlphaListError(error));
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
