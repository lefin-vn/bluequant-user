import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { WalletStatus } from '@/redux/slices/wallet-slice';

export class HelperUtil {
  static delay = async (ms: number) =>
    await new Promise((r) => setTimeout(r, ms));

  static isConnectedWallet = (status: WalletStatus, wallet) => {
    return status == WalletStatus.IDLE && !!wallet;
  };
  static isOwnerAlpha = (userId, alpha: AlphaDto) => {
    if (!alpha.ownerId) return userId === alpha.creatorId;
    return userId === alpha.ownerId;
  };
}
