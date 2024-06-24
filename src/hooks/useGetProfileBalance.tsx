import { getBalanceTokenSuccess } from '@/redux/slices/wallet-slice';
import { useAppDispatch } from '@/redux/store';
import { ERC20Contract } from '@/utils/contract/erc20.contract';
import { ethers } from 'ethers';

export const useGetProfileBalance = () => {
  const dispatch = useAppDispatch();

  const getProfileBalance = async (account) => {
    const usdtContract = new ERC20Contract(
      new ethers.BrowserProvider(window.ethereum) as any,
      account,
      process.env.NEXT_PUBLIC_ERC20_TOKEN_ADDRESS as any
    );
    const usdtBalance = await usdtContract.getBalance(account);
    dispatch(
      getBalanceTokenSuccess({ usdtBalance: ethers.formatEther(usdtBalance) })
    );
  };

  return { getProfileBalance };
};
