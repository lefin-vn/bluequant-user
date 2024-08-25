import { botAuthRequest, botRequest } from '@/request/bot.request';
import { put, takeLatest } from 'redux-saga/effects';
import {
  GetBotPStatisticsStart,
  GetBotTransactionStart,
} from '../actions/bot-action';
import {
  getBotListError,
  getBotListStart,
  getBotListSuccess,
  getBotTransactionStart,
  getBotTransactionSuccess,
} from '../slices/bot-slice';

function* watchGetBotList({ payload }: GetBotPStatisticsStart) {
  try {
    const response = yield botRequest.getAll(payload);
    yield put(getBotListSuccess(response));
  } catch (error: any) {
    yield put(getBotListError(error));
  }
}

function* watchGetBotTransactionStart({ payload }: GetBotTransactionStart) {
  try {
    const response = yield botAuthRequest.getBotTransaction(payload);
    yield put(getBotTransactionSuccess(response));
  } catch (error: any) {
    yield put(getBotListError(error));
  }
}

export default function* botSaga() {
  yield takeLatest(getBotListStart, watchGetBotList);
  yield takeLatest(getBotTransactionStart, watchGetBotTransactionStart);
}
