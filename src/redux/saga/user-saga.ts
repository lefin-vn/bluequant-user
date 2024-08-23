import {
  getAuthorListError,
  getAuthorListStart,
  getAuthorListSuccess,
  getMyProfileError,
  getMyProfileStart,
  getMyProfileSuccess,
  getStatisticError,
  getStatisticStart,
  getStatisticSuccess,
} from '@/redux/slices/user-slice';
import { userAuthRequest, userRequest } from '@/request/user.request';
import { put, takeLatest } from 'redux-saga/effects';
import { LoginByWallet } from '../actions/auth-action';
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

function* watchGetUserStatistic() {
  try {
    const response = yield userAuthRequest.getStatistic();
    yield put(getStatisticSuccess(response));
  } catch (error: any) {
    yield put(getStatisticError(error));
  }
}

export default function* userSaga() {
  yield takeLatest(loginByWallet, watchLoginByWallet);
  yield takeLatest(getMyProfileStart, watchGetMyProfile);
  yield takeLatest(getAuthorListStart, watchGetAuthorList);
  yield takeLatest(getStatisticStart, watchGetUserStatistic);
}
