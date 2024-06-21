import { getWalletSlice, pageLoadedWallet } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useEffect } from 'react';
import { useMetamaskAuth } from './UseMetamaskAuth';
import { useMetamaskListen } from './UseMetamaskListen';
import { useGetProfileBalance } from './useGetProfileBalance';

export const useMetamaskPage = () => {
  const listen = useMetamaskListen();
  const { getProfileBalance } = useGetProfileBalance();

  useMetamaskAuth();

  const dispatch = useAppDispatch();
  const { wallet, chainId, balance } = useAppSelector(getWalletSlice);

  useEffect(() => {
    const onLoad = async () => {
      if (typeof window !== undefined) {
        // start by checking if window.ethereum is present, indicating a wallet extension
        const ethereumProviderInjected = typeof window.ethereum !== 'undefined';
        // this could be other wallets so we can verify if we are dealing with metamask
        // using the boolean constructor to be explecit and not let this be used as a falsy value (optional)
        const isMetamaskInstalled =
          ethereumProviderInjected && Boolean(window?.ethereum?.isMetaMask);

        // local could be null if not present in LocalStorage
        // const local = window.localStorage.getItem(metamaskLocalStateKey);
        // const { wallet, balance } = local
        //   ? JSON.parse(local)
        //   : // backup if local storage is empty
        //     { wallet: null, balance: null };

        // user was previously connected, start listening to MM
        if (wallet && chainId) {
          listen();
        }

        const reloadChainId = await window?.ethereum?.request({
          method: 'eth_chainId',
        });

        dispatch(
          pageLoadedWallet({
            isMetamaskInstalled,
            wallet: wallet as any,
            balance: balance as any,
            chainId: reloadChainId as any,
          })
        );
      }
    };
    onLoad();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
};
