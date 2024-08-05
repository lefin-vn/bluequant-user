import { getAlphaFavoriteStart } from '@/redux/slices/alpha-favorite-slice';
import { getAuthSlice } from '@/redux/slices/auth-slice';
import { getMyProfileStart } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';
import { useEffect } from 'react';

export function useFetchMyProfile() {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector(getAuthSlice);
  const { wallet, status } = useAppSelector(getWalletSlice);

  const isConnectWallet = HelperUtil.isConnectedWallet(status, wallet);

  useEffect(() => {
    if (wallet && isConnectWallet && token) {
      getMyProfile();
      getMyAlphaFavorite();
    }
  }, [wallet, token, isConnectWallet]); // eslint-disable-line react-hooks/exhaustive-deps

  const getMyProfile = () => {
    dispatch(getMyProfileStart());
  };
  const getMyAlphaFavorite = () => {
    dispatch(getAlphaFavoriteStart());
  };
}
