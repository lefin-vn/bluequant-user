import { WalletStatus } from '@/redux/slices/wallet-slice';

export class HelperUtil {
  static delay = async (ms: number) =>
    await new Promise((r) => setTimeout(r, ms));

  static isConnectedWallet = (status, wallet) =>
    status === WalletStatus.IDLE && typeof wallet === 'string';
}
