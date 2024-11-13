'use client';

import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useEffect } from 'react';

export const useConnectExchange = () => {
  const dispatch = useAppDispatch();
  const { isConnectExchange } = useAppSelector(getWalletSlice);

  const connectExchange = () => {
    dispatch(getUsdtExchangeStart());
  };

  useEffect(() => {
    if (!isConnectExchange) {
      connectExchange();
    }
  }, []);
};
