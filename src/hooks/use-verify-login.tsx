import { getAuthSlice } from '@/redux/slices/auth-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { useState } from 'react';

export const useVerifyLogin = () => {
  const [isVerified, setIsVerified] = useState(false);
  const { wallet } = useAppSelector(getWalletSlice);
  const checkVerifyLogin = () => {
    if (!wallet) {
      setIsVerified(true);
    } else {
      setIsVerified(false);
    }
  };

  const handleClose = () => {
    setIsVerified(false);
  };

  return {
    isVerified,
    handleClose,
    checkVerifyLogin,
    setIsVerified,
  };
};
