import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import {
  NetworkTransactionDto,
  TransactionDto,
} from '@/dto/transaction-dto/transaction-dto';
import {
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { WalletStatus } from '@/redux/slices/wallet-slice';
import { store } from '@/redux/store';
import { FormatUtil } from './format';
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

  static checkAndVerifyEmail = (callback) => {
    const { myProfile } = store.getState().userSlice;
    if (!myProfile?.email || !myProfile?.isEmailVerify) {
      store.dispatch(
        setModalFullLayout({
          visible: true,
          modalLayout: ModalLayout.NOTIFICATION_EMAIL,
          isHideMainContent: false,
        })
      );
    } else {
      callback();
    }
  };

  static getSenderOrReceiver = (
    userId: number,
    senderId: number,
    sender: UserDto,
    receiver: UserDto
  ): UserDto => {
    return senderId === userId ? receiver : sender;
  };

  static senderOrReceiverByTx = (
    transaction: TransactionDto,
    userId: number
  ) => {
    return this.getSenderOrReceiver(
      userId as any,
      transaction.senderId as any,
      transaction.sender as any,
      transaction.receiver as any
    );
  };

  static getToAddress = (
    transaction: TransactionDto,
    userId: number
  ): string => {
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return this.senderOrReceiverByTx(transaction, userId)?.evmAddress || '';
      default:
        return transaction?.networkTransaction?.to || '';
    }
  };

  static generateFilterType = (transaction: TransactionDto, userId: number) => {
    const isReceiver = transaction.receiverId === userId;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        if (!!transaction.alphaId) {
          return isReceiver
            ? TransactionTableType.SELL_ALPHA
            : TransactionTableType.BUY_ALPHA;
        }
      default:
        return transaction.type;
    }
  };

  static calcTxFee = (networkTx: NetworkTransactionDto) => {
    const fee =
      (Number(networkTx?.gasPrice || 0) * (networkTx?.gas || 0)) / 1e18;
    return FormatUtil.convertCurrency(fee);
  };

  static colorTx = (transaction: TransactionDto, userId: number) => {
    const isReceiver = transaction.receiverId === userId;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return isReceiver ? '#0F8A6F' : '#D2311B';
    }
  };

  static calcTxAmount = (transaction) => {
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        const price = JSON.parse(
          transaction?.networkTransaction?.transactionLogs
        )?.price;
        const convertPrice = price / 1e18;
        return convertPrice;
      case TransactionType.ERC20_APPROVE:
        const tokenId = JSON.parse(
          transaction?.networkTransaction?.transactionLogs
        )?.tokenId;
        const convertTokenId = tokenId / 1e18;
        return convertTokenId;
    }
  };
}
