import { all } from 'redux-saga/effects';
import alphaSaga from './saga/alpha-saga';
import userSaga from './saga/user-saga';
import botSaga from './saga/bot-saga';
import transactionSaga from './saga/transaction-saga';
import apiKeySaga from './saga/api-key-saga';

function* rootSaga() {
  yield all([
    alphaSaga(),
    botSaga(),
    userSaga(),
    transactionSaga(),
    apiKeySaga(),
  ]);
}

export default rootSaga;
