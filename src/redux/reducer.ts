import { combineReducers } from '@reduxjs/toolkit';
import alphaSlice from './slices/alpha-slice';
import botSlice from './slices/bot-slice';
import layoutSlice from './slices/layout-slice';
import userSlice from './slices/user-slice';
import walletSlice from './slices/wallet-slice';
import userTabSlice from './slices/user-tab-slice';

export const rootReducer = combineReducers({
  walletSlice,
  alphaSlice,
  botSlice,
  userSlice,
  layoutSlice,
  userTabSlice,
});
