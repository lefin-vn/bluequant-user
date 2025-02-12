import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { botRequest } from '@/request/bot.request';
import { put, takeLatest } from 'redux-saga/effects';
import {
  GetBotPStatisticsStart,
  GetBotTransactionStart,
} from '../actions/bot-action';
import {
  getBotListError,
  getBotListStart,
  getBotListSuccess,
  getBotTemporariesStart,
  getBotTemporariesSuccess,
  getBotTransactionStart,
  getBotTransactionSuccess,
} from '../slices/bot-slice';
import { store } from '../store';
import { botUserStatisticRequest } from '@/request/bot-user-statistic.request';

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
    const response = yield botUserStatisticRequest.getBotTransaction(payload);
    yield put(getBotTransactionSuccess(response));
  } catch (error: any) {
    yield put(getBotListError(error));
  }
}

function* watchGetBotTemporariesStart() {
  try {
    const response = yield botRequest.getAll({
      page: 0,
      take: 10,
      orderBy: 'createdAt',
      sortBy: Sort.DESC,
      status: BotStatus.TEMPORARY,
      creatorId: store.getState()?.userSlice?.myProfile?.id,
    });
    yield put(getBotTemporariesSuccess(response?.data));
  } catch (error: any) {
    yield console.log(error);
  }
}

export default function* botSaga() {
  yield takeLatest(getBotListStart, watchGetBotList);
  yield takeLatest(getBotTransactionStart, watchGetBotTransactionStart);
  yield takeLatest(getBotTemporariesStart, watchGetBotTemporariesStart);
}
