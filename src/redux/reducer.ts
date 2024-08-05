import { combineReducers } from '@reduxjs/toolkit';
import alphaSlice from './slices/alpha-slice';
import authSlice from './slices/auth-slice';
import botSlice from './slices/bot-slice';
import layoutSlice from './slices/layout-slice';
import userSlice from './slices/user-slice';
import walletSlice from './slices/wallet-slice';
import transactionSlice from './slices/transaction-slice';
import alphaFavoriteSlice from './slices/alpha-favorite-slice';

export const rootReducer = combineReducers({
  walletSlice,
  alphaSlice,
  botSlice,
  userSlice,
  layoutSlice,
  authSlice,
  transactionSlice,
  alphaFavoriteSlice,
});
