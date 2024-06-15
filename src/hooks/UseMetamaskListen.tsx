import { connectWallet, disconnectWallet } from '@/redux/slices/wallet-slice';
import { useAppDispatch } from '@/redux/store';

export const useMetamaskListen = () => {
  const dispatch = useAppDispatch();

  return () => {
    window.ethereum.on('accountsChanged', async (newAccounts: string[]) => {
      if (newAccounts.length > 0) {
        // // uppon receiving a new wallet, we'll request again the balance to synchronize the UI.
        // const newBalance = await window.ethereum!.request({
        //   method: 'eth_getBalance',
        //   params: [newAccounts[0], 'latest'],
        // });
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
      console.log('chainId: ', chainId);
    });
  };
};
