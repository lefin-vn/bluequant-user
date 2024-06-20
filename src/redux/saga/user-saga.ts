import { UpdateMyProfile } from '@/redux/actions/user-action';
import {
  getMyProfileError,
  getMyProfileStart,
  getMyProfileSuccess,
  updateMyProfile,
  updateMyProfileError,
  updateMyProfileSuccess,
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

function* watchUpdateMyProfile({ payload }: UpdateMyProfile) {
  try {
    yield userAuthRequest.updateMyProfile(payload);
    yield put(getMyProfileStart());
    yield put(updateMyProfileSuccess());
  } catch (error: any) {
    yield put(updateMyProfileError(error));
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

export default function* userSaga() {
  yield takeLatest(loginByWallet, watchLoginByWallet);
  yield takeLatest(updateMyProfile, watchUpdateMyProfile);
  yield takeLatest(getMyProfileStart, watchGetMyProfile);
}
