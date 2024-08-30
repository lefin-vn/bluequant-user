import { apiKeyRequest } from '@/request/apiKey.request';
import { put, takeLatest } from 'redux-saga/effects';
import {
  getApiKeyError,
  getApiKeyStart,
  getApiKeySuccess,
} from '../slices/api-key-slice';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';

function* watchGetApiKeyList({ payload }: { payload: SearchApiKeyDto }) {
  try {
    const response = yield apiKeyRequest.search(payload);
    yield put(getApiKeySuccess(response));
  } catch (error: any) {
    yield put(getApiKeyError(error));
  }
}

export default function* apiKeySaga() {
  yield takeLatest(getApiKeyStart, watchGetApiKeyList);
}
