import { combineReducers } from '@reduxjs/toolkit';
import alphaSlice from './slices/alpha-slice';
import apiKeySlice from './slices/api-key-slice';
import authSlice from './slices/auth-slice';
import botSlice from './slices/bot-slice';
import layoutSlice from './slices/layout-slice';
import transactionSlice from './slices/transaction-slice';
import userSlice from './slices/user-slice';
import walletSlice from './slices/wallet-slice';
import blogSlice from './slices/blog-slice';

export const rootReducer = combineReducers({
  walletSlice,
  alphaSlice,
  botSlice,
  userSlice,
  layoutSlice,
  authSlice,
  transactionSlice,
  apiKeySlice,
  blogSlice,
});
