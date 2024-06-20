'use client';

import { useEffect } from 'react';

// types
import { useIntlRouter } from '@/navigation';
import { getAuthSlice } from '@/redux/slices/auth-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';

// ==============================|| AUTH GUARD ||============================== //

export const AuthGuard = ({ children }) => {
  const { token } = useAppSelector(getAuthSlice);
  const { wallet } = useAppSelector(getWalletSlice);

  const router = useIntlRouter();

  useEffect(() => {
    if (!wallet || !token) {
      router.push('/login');
    }
  }, [wallet, router, token]);

  return children;
};
