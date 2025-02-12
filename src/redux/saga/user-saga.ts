import {
  getAuthorListError,
  getAuthorListStart,
  getAuthorListSuccess,
  getMyProfileError,
  getMyProfileStart,
  getMyProfileSuccess,
  getTopAuthorListError,
  getTopAuthorListStart,
  getTopAuthorListSuccess,
  getUserStatisticError,
  getUserStatisticStart,
  getUserStatisticSuccess,
} from '@/redux/slices/user-slice';
import { userStatisticRequest } from '@/request/user-statistic.request';
import { userAuthRequest, userRequest } from '@/request/user.request';
import { put, takeLatest } from 'redux-saga/effects';
import { LoginByWallet } from '../actions/auth-action';
import {
  GetTopAuthorListStart,
  GetUserStatisticStart,
} from '../actions/user-action';
import { getApiKeyStart } from '../slices/api-key-slice';
import {
  loginByWallet,
  loginByWalletError,
  loginByWalletSuccess,
} from '../slices/auth-slice';
import { getBotTemporariesStart } from '../slices/bot-slice';
import {
  disconnectExchange,
  getUsdtExchangeStart,
  getUsdtExchangeSuccess,
} from '../slices/wallet-slice';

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
    yield put(getBotTemporariesStart());
    yield put(getApiKeyStart());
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

function* watchGetTopAuthorList({ payload }: GetTopAuthorListStart) {
  try {
    const response = yield userRequest.getTopAuthorList(payload);
    yield put(getTopAuthorListSuccess(response));
  } catch (error: any) {
    yield put(getTopAuthorListError(error));
  }
}

function* watchGetUserStatistic({ payload }: GetUserStatisticStart) {
  try {
    const response = yield userStatisticRequest.getStatistic(payload.id);
    yield put(getUserStatisticSuccess(response));
  } catch (error: any) {
    yield put(getUserStatisticError(error));
  }
}
function* watchUsdtExchange({ payload }: any) {
  try {
    const response = yield userAuthRequest.getExchangeBinance();
    yield put(getUsdtExchangeSuccess(response));
  } catch (error: any) {
    yield put(disconnectExchange(error));
    console.log(error);
  }
}

export default function* userSaga() {
  yield takeLatest(loginByWallet, watchLoginByWallet);
  yield takeLatest(getMyProfileStart, watchGetMyProfile);
  yield takeLatest(getAuthorListStart, watchGetAuthorList);
  yield takeLatest(getTopAuthorListStart, watchGetTopAuthorList);
  yield takeLatest(getUserStatisticStart, watchGetUserStatistic);
  yield takeLatest(getUsdtExchangeStart, watchUsdtExchange);
}
