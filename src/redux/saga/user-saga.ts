import { delay, put, takeLatest } from 'redux-saga/effects';
import userRequest from '@/request/user.request';
import {
  getUserInfoError,
  getUserInforByUserIdStart,
  getUserInfoSuccess,
} from '@/redux/slices/user-slice';
import { GetUserInforByUserIdStart } from '@/redux/actions/user-action';

function* watchGetUserInfo({ payload }: GetUserInforByUserIdStart) {
  try {
    const response = yield userRequest.getInfoById(payload);
    yield delay(500);
    yield put(getUserInfoSuccess(response));
  } catch (error: any) {
    yield put(getUserInfoError(error));
  }
}

export default function* userSaga() {
  yield takeLatest(getUserInforByUserIdStart, watchGetUserInfo);
}
