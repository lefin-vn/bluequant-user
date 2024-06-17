import { ErrorAction, LoginResponse } from '@/dto/common.dto';
import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import { LoginByWallet } from '../actions/auth-action';
import { getPersistConfig } from '../storage';
import { RootState } from '../store';
import { disconnectWallet } from './wallet-slice';

export type IAuthSlice = {
  loadingLoginByWallet?: boolean;
  loadingSignMessage?: boolean;
  token?: string;
  expireTime?: number;
};

const initialState: IAuthSlice = {};

const sliceName = 'authSlice';

const authSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    signMessageStart: (state: IAuthSlice) => {
      state.loadingSignMessage = true;
    },
    loginByWallet: (state: IAuthSlice, { payload }: LoginByWallet) => {
      state.loadingLoginByWallet = true;
    },
    loginByWalletSuccess: (
      state: IAuthSlice,
      { payload }: { payload: LoginResponse }
    ) => {
      state.loadingLoginByWallet = false;
      state.token = payload.token;
      state.expireTime = Date.now() + payload.expiresIn * 1000;
    },
    loginByWalletError: (state: IAuthSlice, { payload }: ErrorAction) => {
      state.loadingLoginByWallet = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(disconnectWallet, (state, action) => {
      return initialState;
    });
  },
});

export const getAuthSlice = (state: RootState): IAuthSlice => state[sliceName];

export const {
  loginByWallet,
  loginByWalletSuccess,
  loginByWalletError,
  signMessageStart,
} = authSlice.actions;

export default persistReducer(
  getPersistConfig(sliceName, { whitelist: ['token', 'expiresIn'] }),
  authSlice.reducer
);
