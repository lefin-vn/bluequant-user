import {
  GetUserProfileByIdStart,
  UpdateUserProfile,
} from '@/redux/actions/user-action';
import {
  getUserProfileByIdStart,
  getUserProfileError,
  getUserProfileSuccess,
  updateUserProfile,
} from '@/redux/slices/user-slice';
import userRequest from '@/request/user.request';
import { LoginByWallet } from '../actions/auth-action';
import {
  loginByWallet,
  loginByWalletError,
  loginByWalletSuccess,
} from '../slices/auth-slice';
import { put, takeLatest } from 'redux-saga/effects';

function* watchGetUserProfileById({ payload }: GetUserProfileByIdStart) {
  try {
    const response = yield userRequest.getInfoById(payload);
    yield put(getUserProfileSuccess(response));
  } catch (error: any) {
    yield put(getUserProfileError(error));
  }
}

function* watchLoginByWallet({ payload }: LoginByWallet) {
  try {
    const response = yield userRequest.loginByWallet(payload);
    yield put(loginByWalletSuccess(response));
  } catch (error: any) {
    yield put(loginByWalletError(error));
  }
}

function* watchUpdateUserProfile({ payload }: UpdateUserProfile) {
  try {
    const response = yield userRequest.updateMyProfile(payload);
    yield put(getUserProfileSuccess(response));
  } catch (error: any) {
    yield put(getUserProfileError(error));
  }
}

export default function* userSaga() {
  yield takeLatest(getUserProfileByIdStart, watchGetUserProfileById);
  yield takeLatest(loginByWallet, watchLoginByWallet);
  yield takeLatest(updateUserProfile, watchUpdateUserProfile);
}
