import {
  connectWallet,
  disconnectWallet,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { useGetProfileBalance } from '../fetch/use-get-profile-balance';
const debounce = require('lodash.debounce');

export const useMetamaskListen = () => {
  const t = useTranslations('index');
  const dispatch = useAppDispatch();
  const { chainId, wallet } = useAppSelector(getWalletSlice);
  const { getProfileBalance } = useGetProfileBalance();

  const toastErrorSupportNetwork = debounce(() => {
    toast.warning(t('error_un_support_network'), { position: 'bottom-center' });
  }, 200);

  useEffect(() => {
    const switchNetwork = async () => {
      try {
        if (!!window?.ethereum && Constants.supportChainId != chainId) {
          await (window as any).ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [
              {
                chainId: `0x${Number(process.env.NEXT_PUBLIC_SUPPORT_CHAIN_ID).toString(16)}`,
              },
            ],
          });
        }
      } catch (switchError: any) {
        console.log('switchError', switchError);
      }
    };

    switchNetwork();
    // addToken();
  }, [chainId]);

  useEffect(() => {
    if (!!wallet && chainId == Constants.supportChainId) {
      getProfileBalance(wallet);
    }
  }, [wallet, chainId]);

  return () => {
    window.ethereum.on('accountsChanged', async (newAccounts: string[]) => {
      if (newAccounts.length > 0) {
        console.log('wallet: ', wallet, newAccounts[0]);
        if (wallet !== newAccounts[0]) {
          dispatch(disconnectWallet());
          return;
        }
        // uppon receiving a new wallet, we'll request again the balance to synchronize the UI.
        const chainId = await window.ethereum.request({
          method: 'eth_chainId',
        });

        dispatch(
          connectWallet({
            wallet: newAccounts[0],
            balance: '0',
            chainId,
          })
        );
      } else {
        // if the length is 0, then the user has disconnected from the wallet UI
        dispatch(disconnectWallet());
      }
    });

    window.ethereum.on('chainChanged', (chainId: string) => {
      if (Constants.supportChainId != chainId) {
        toastErrorSupportNetwork();
        dispatch(disconnectWallet());
      }
    });
  };
};
