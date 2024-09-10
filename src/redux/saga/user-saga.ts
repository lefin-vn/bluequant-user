import {
  getAuthorListError,
  getAuthorListStart,
  getAuthorListSuccess,
  getMyProfileError,
  getMyProfileStart,
  getMyProfileSuccess,
  getTopAuthorListStart,
  getTopAuthorListError,
  getTopAuthorListSuccess,
  getUserStatisticError,
  getUserStatisticStart,
  getUserStatisticSuccess,
  getIdsTop3Author,
} from '@/redux/slices/user-slice';
import { userAuthRequest, userRequest } from '@/request/user.request';
import { put, takeLatest } from 'redux-saga/effects';
import { LoginByWallet } from '../actions/auth-action';
import { GetUserStatisticStart } from '../actions/user-action';
import {
  loginByWallet,
  loginByWalletError,
  loginByWalletSuccess,
} from '../slices/auth-slice';

function* watchLoginByWallet({ payload }: LoginByWallet) {
  try {
    const response = yield userRequest.loginByWallet(payload);
    yield put(loginByWalletSuccess(response));
  } catch (error: any) {
    yield put(loginByWalletError(error));
  }
}

function* watchGetMyProfile() {
  try {
    const response = yield userAuthRequest.getMyProfile();
    yield put(getMyProfileSuccess(response));
  } catch (error: any) {
    yield put(getMyProfileError(error));
  }
}

function* watchGetAuthorList({ payload }: any) {
  try {
    const response = yield userRequest.getAuthorList(payload);
    yield put(getAuthorListSuccess(response));
  } catch (error: any) {
    yield put(getAuthorListError(error));
  }
}

function* watchGetTopAuthorList({ payload }: any) {
  console.log(payload);
  try {
    const response = yield userRequest.getAuthorList(payload);
    if (payload.page == 0) {
      const topIds = response?.data?.slice(0, 3).map((author) => author.id);
      yield put(getIdsTop3Author(topIds as number[]));
    }
    yield put(getTopAuthorListSuccess(response));
  } catch (error: any) {
    yield put(getTopAuthorListError(error));
  }
}

function* watchGetUserStatistic({ payload }: GetUserStatisticStart) {
  try {
    const response = yield userRequest.getStatistic(payload.id);
    yield put(getUserStatisticSuccess(response));
  } catch (error: any) {
    yield put(getUserStatisticError(error));
  }
}

export default function* userSaga() {
  yield takeLatest(loginByWallet, watchLoginByWallet);
  yield takeLatest(getMyProfileStart, watchGetMyProfile);
  yield takeLatest(getAuthorListStart, watchGetAuthorList);
  yield takeLatest(getTopAuthorListStart, watchGetTopAuthorList);
  yield takeLatest(getUserStatisticStart, watchGetUserStatistic);
}
