import { getProfileBalanceSuccess } from '@/redux/slices/wallet-slice';
import { useAppDispatch } from '@/redux/store';
import { ERC20Contract } from '@/utils/contract/erc20.contract';
import { ethers } from 'ethers';

export const useGetProfileBalance = () => {
  const dispatch = useAppDispatch();

  const getProfileBalance = async (account) => {
    const usdtContract = new ERC20Contract(
      new ethers.BrowserProvider(window.ethereum) as any,
      process.env.NEXT_PUBLIC_ERC20_TOKEN_ADDRESS as any
    );

    const nativeBalance = await window.ethereum!.request({
      method: 'eth_getBalance',
      params: [account, 'latest'],
    });

    const usdtBalance = await usdtContract.getBalance(account);
    dispatch(
      getProfileBalanceSuccess({
        usdtBalance: ethers.formatEther(usdtBalance),
        nativeBalance: parseInt(nativeBalance, 16) / 1e18,
      })
    );
  };

  return { getProfileBalance };
};
