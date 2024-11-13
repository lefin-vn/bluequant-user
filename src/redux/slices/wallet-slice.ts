import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import {
  ConnectWalletAction,
  GetProfileBalanceSuccess,
  PageLoadedWalletAction,
} from '../actions/wallet-action';
import { getPersistConfig } from '../storage';
import { RootState } from '../store';
import { IBalanceExchange } from '@/dto/common.dto';

export enum WalletStatus {
  LOADING = 'LOADING',
  IDLE = 'IDLE',
  PAGE_NOT_LOADED = 'PAGE_NOT_LOADED',
}

export type IWalletSlice = {
  wallet: string | null;
  isMetamaskInstalled: boolean;
  status: WalletStatus;
  balance: string | null;
  usdtBalance: string | null;
  chainId: string | null;
  redirectUrl: string | null;
  usdtExchange: IBalanceExchange | null;
  isConnectExchange: boolean;
};

const initialState: IWalletSlice = {
  wallet: null,
  isMetamaskInstalled: false,
  status: WalletStatus.LOADING,
  balance: null,
  usdtBalance: null,
  chainId: null,
  redirectUrl: null,
  usdtExchange: null,
  isConnectExchange: false,
};

const sliceName = 'walletSlice';

const walletSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    setRedirectUrl: (state, action) => {
      state.redirectUrl = action.payload;
    },
    clearRedirectUrl: (state) => {
      state.redirectUrl = null;
    },
    connectWallet: (state: IWalletSlice, { payload }: ConnectWalletAction) => {
      state.wallet = payload.wallet;
      state.balance = payload.balance;
      state.chainId = payload.chainId;
      state.status = WalletStatus.IDLE;
    },
    disconnectWallet: (state: IWalletSlice) => {
      state.wallet = null;
      state.balance = null;
      state.chainId = null;
      window.location.reload();
    },
    getProfileBalanceSuccess: (
      state: IWalletSlice,
      { payload }: GetProfileBalanceSuccess
    ) => {
      state.usdtBalance = payload.usdtBalance;
      state.balance = state.balance || payload.nativeBalance;
    },
    changNetwork: (state: IWalletSlice, { payload }: { payload: string }) => {
      state.chainId = payload;
    },
    pageLoadedWallet: (
      state: IWalletSlice,
      { payload }: PageLoadedWalletAction
    ) => {
      state.wallet = payload.wallet;
      state.balance = payload.balance;
      state.chainId = payload.chainId;
      state.isMetamaskInstalled = payload.isMetamaskInstalled;
      state.status = WalletStatus.IDLE;
    },
    loadingWallet: (state: IWalletSlice) => {
      state.status = WalletStatus.LOADING;
    },
    idleWallet: (state: IWalletSlice) => {
      state.status = WalletStatus.IDLE;
    },
    getUsdtExchangeStart: (state: IWalletSlice) => {
      state.usdtExchange = null;
    },
    getUsdtExchangeSuccess: (state: IWalletSlice, { payload }) => {
      state.usdtExchange = payload;
      state.isConnectExchange = true;
    },
    disconnectExchange: (state: IWalletSlice) => {
      state.usdtExchange = null;
      state.isConnectExchange = false;
    },
  },
});

export const getWalletSlice = (state: RootState): IWalletSlice =>
  state[sliceName];

export const {
  setRedirectUrl,
  connectWallet,
  clearRedirectUrl,
  disconnectWallet,
  pageLoadedWallet,
  loadingWallet,
  idleWallet,
  changNetwork,
  getProfileBalanceSuccess,
  getUsdtExchangeStart,
  getUsdtExchangeSuccess,
  disconnectExchange,
} = walletSlice.actions;

export default persistReducer(
  getPersistConfig(sliceName, { whitelist: ['wallet', 'balance', 'chainId'] }),
  walletSlice.reducer
);
