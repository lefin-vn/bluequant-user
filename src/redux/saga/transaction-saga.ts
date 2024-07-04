import { put, takeLatest } from 'redux-saga/effects';
import {
  getTransactionsError,
  getTransactionsStart,
  getTransactionsSuccess,
} from '../slices/transaction-slice';
import { GetTransactionsStart } from '../actions/transaction-action';
import { transactionAuthAPI } from '@/request/transaction.request';

function* watchGetTransactions({ payload }: GetTransactionsStart) {
  try {
    const response = yield transactionAuthAPI.myTransaction(payload);
    yield put(getTransactionsSuccess(response));
  } catch (error: any) {
    yield put(getTransactionsError(error));
  }
}

export default function* transactionSaga() {
  yield takeLatest(getTransactionsStart, watchGetTransactions);
}
