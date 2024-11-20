import { apiKeyRequest } from '@/request/apiKey.request';
import { put, takeLatest } from 'redux-saga/effects';
import {
  getApiKeyError,
  getApiKeyStart,
  getApiKeySuccess,
} from '../slices/api-key-slice';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';
import { store } from '../store';
import { Sort } from '@/dto/common.dto';

function* watchGetApiKeyList() {
  try {
    const response = yield apiKeyRequest.search({
      page: 0,
      take: 10,
      orderBy: 'createdAt',
      sortBy: Sort.DESC,
      userId: store.getState()?.userSlice?.myProfile?.id,
    });
    yield put(getApiKeySuccess(response));
  } catch (error: any) {
    yield put(getApiKeyError(error));
  }
}

export default function* apiKeySaga() {
  yield takeLatest(getApiKeyStart, watchGetApiKeyList);
}
