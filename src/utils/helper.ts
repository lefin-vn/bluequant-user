import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { WalletStatus } from '@/redux/slices/wallet-slice';
import { store } from '@/redux/store';
export class HelperUtil {
  static delay = async (ms: number) =>
    await new Promise((r) => setTimeout(r, ms));

  static isConnectedWallet = (status: WalletStatus, wallet) => {
    return status == WalletStatus.IDLE && !!wallet;
  };

  static isOwnerAlpha = (userId, alpha: AlphaDto) => {
    if (!alpha?.ownerId) return userId === alpha?.creatorId;
    return userId === alpha?.ownerId;
  };

  static isCreatorByYou = (userId, creatorId) => {
    return userId === creatorId;
  };

  static getSenderOrReceiver = (
    userId: number,
    senderId: number,
    sender: UserDto,
    receiver: UserDto
  ): UserDto => {
    return senderId === userId ? receiver : sender;
  };

  static generateOwnerAlpha = (
    userId?: number,
    creator?: UserDto,
    owner?: UserDto
  ): UserDto | undefined => {
    if (!owner && userId === creator?.id) return undefined;
    if (owner) return owner;
    return creator;
  };

  static checkLogin = (callback) => {
    const { wallet } = store.getState().walletSlice;
    if (!wallet) {
      store.dispatch(
        setModalFullLayout({
          visible: true,
          modalLayout: ModalLayout.SUGGEST_LOGIN,
          isHideMainContent: false,
        })
      );
    } else {
      callback();
    }
  };
}
