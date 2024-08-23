import { getAuthSlice } from '@/redux/slices/auth-slice';
import { getStatisticStart } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';
import { useEffect } from 'react';

export function useFetchUserStatistic() {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector(getAuthSlice);
  const { wallet, status } = useAppSelector(getWalletSlice);

  const isConnectWallet = HelperUtil.isConnectedWallet(status, wallet);

  useEffect(() => {
    if (wallet && isConnectWallet && token) {
      getUserStatistic();
    }
  }, [wallet, token, isConnectWallet]); // eslint-disable-line react-hooks/exhaustive-deps

  const getUserStatistic = () => {
    dispatch(getStatisticStart());
  };
}
