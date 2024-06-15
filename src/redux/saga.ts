import { all } from 'redux-saga/effects';
import alphaSaga from './saga/alpha-saga';
import userSaga from './saga/user-saga';
import botSaga from './saga/bot-saga';

function* rootSaga() {
  yield all([alphaSaga(), botSaga(), userSaga()]);
}

export default rootSaga;
