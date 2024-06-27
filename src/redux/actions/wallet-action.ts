import { PayloadName } from '../../dto/common.dto';

export type ConnectWalletAction = Record<
  PayloadName,
  {
    wallet: string;
    balance: string;
    chainId: string | null;
  }
>;

export type PageLoadedWalletAction = Record<
  PayloadName,
  {
    wallet: string;
    balance: string;
    chainId: string | null;
    isMetamaskInstalled: boolean;
  }
>;

export type GetBalanceTokenSuccess = Record<
  PayloadName,
  {
    usdtBalance: any;
  }
>;
