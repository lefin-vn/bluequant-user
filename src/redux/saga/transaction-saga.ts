import { transactionAPI } from '@/request/transaction.request';
import { put, takeLatest } from 'redux-saga/effects';
import { GetTransactionsStart } from '../actions/transaction-action';
import {
  getTransactionsError,
  getTransactionsStart,
  getTransactionsSuccess,
} from '../slices/transaction-slice';

function* watchGetTransactions({ payload }: GetTransactionsStart) {
  try {
    const response = yield transactionAPI.searchTransaction(payload);
    yield put(getTransactionsSuccess(response));
  } catch (error: any) {
    yield put(getTransactionsError(error));
  }
}

export default function* transactionSaga() {
  yield takeLatest(getTransactionsStart, watchGetTransactions);
}
