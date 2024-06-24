import { createSlice } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import {
  ConnectWalletAction,
  GetBalanceTokenSuccess,
  PageLoadedWalletAction,
} from '../actions/wallet-action';
import { getPersistConfig } from '../storage';
import { RootState } from '../store';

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
};

const initialState: IWalletSlice = {
  wallet: null,
  isMetamaskInstalled: false,
  status: WalletStatus.LOADING,
  balance: null,
  usdtBalance: null,
  chainId: null,
};

const sliceName = 'walletSlice';

const walletSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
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
    },
    // getBalanceToken: (
    //   state: IWalletSlice,
    //   { payload }: ConnectWalletAction
    // ) => {},

    getBalanceTokenSuccess: (
      state: IWalletSlice,
      { payload }: GetBalanceTokenSuccess
    ) => {
      state.usdtBalance = payload.usdtBalance;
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
  },
});

export const getWalletSlice = (state: RootState): IWalletSlice =>
  state[sliceName];

export const {
  connectWallet,
  disconnectWallet,
  pageLoadedWallet,
  loadingWallet,
  idleWallet,
  changNetwork,
  getBalanceTokenSuccess,
} = walletSlice.actions;

export default persistReducer(
  getPersistConfig(sliceName, { whitelist: ['wallet', 'balance', 'chainId'] }),
  walletSlice.reducer
);
