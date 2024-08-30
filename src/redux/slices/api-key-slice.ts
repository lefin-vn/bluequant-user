import { ApiKeyDto } from '@/dto/api-key/api-key-dto';
import { ErrorAction, PageDto } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { SearchApiKeyDto } from '@/dto/api-key/search-api-key.dto';

export type IApiKeySlice = {
  paramsGetApiKeyList: SearchApiKeyDto;
  loadingApiKeyList?: boolean;
  apiKeyList?: PageDto<ApiKeyDto> | any;
  errorMessage?: string;
};

const initialState: IApiKeySlice = {
  paramsGetApiKeyList: {},
  loadingApiKeyList: false,
  apiKeyList: {},
  errorMessage: undefined,
};

const sliceName = 'apiKeySlice';

const apiKeySlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getApiKeyStart: (
      state: IApiKeySlice,
      { payload }: { payload: SearchApiKeyDto }
    ) => {
      state.loadingApiKeyList = true;
      state.paramsGetApiKeyList = payload;
    },
    getApiKeySuccess: (
      state: IApiKeySlice,
      { payload }: { payload: PageDto<ApiKeyDto> }
    ) => {
      state.loadingApiKeyList = false;
      state.apiKeyList = payload;
      state.errorMessage = undefined;
    },
    getApiKeyError: (state: IApiKeySlice, { payload }: ErrorAction) => {
      state.loadingApiKeyList = false;
    },
  },
});

export const getApiKeySlice = (state: RootState): IApiKeySlice =>
  state[sliceName];

export const { getApiKeyStart, getApiKeySuccess, getApiKeyError } =
  apiKeySlice.actions;

export default apiKeySlice.reducer;
