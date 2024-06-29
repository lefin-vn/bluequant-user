/* eslint-disable react-hooks/exhaustive-deps */
import {
  getAuthSlice,
  loginByWallet,
  signMessageStart,
} from '@/redux/slices/auth-slice';
import { disconnectWallet, getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

export const useMetamaskAuth = () => {
  const t = useTranslations('index');

  const dispatch = useAppDispatch();
  const { wallet, chainId, status, isMetamaskInstalled } =
    useAppSelector(getWalletSlice);

  const { token } = useAppSelector(getAuthSlice);

  const isConnected = HelperUtil.isConnectedWallet(status, wallet);

  const handleSignMessage = async () => {
    try {
      dispatch(signMessageStart());
      const timestamp = Math.round(Date.now() / 1000);

      const message = `Bluequant need you signing to login at timestamp: ${timestamp}`;

      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [
          message,
          //await ethereum?.request({method: "eth_requestAccounts"})[0]
          wallet,
        ],
      });

      dispatch(
        loginByWallet({ evmAddress: wallet as string, signature, timestamp })
      );
    } catch (err) {
      dispatch(disconnectWallet());
      toast.error(t('you_need_to_sign_message'));
    }
  };

  useEffect(() => {
    if (isConnected && wallet && chainId && isMetamaskInstalled && !token) {
      handleSignMessage();
    }
  }, [isConnected, wallet, chainId, isMetamaskInstalled, token]);
};
