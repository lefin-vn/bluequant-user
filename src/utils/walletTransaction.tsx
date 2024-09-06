import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { TransactionDto } from '@/dto/transaction-dto/transaction-dto';
import {
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';
import { store } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import { Chip } from '@mui/material';

export class WalletTransactionUtil {
  static calculateAmount = (transaction) => {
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
        const converttokenId = tokenId / 1e18;
        return converttokenId;
    }
  };
  static valueAmount = (transaction) => {
    const { myProfile } = store.getState().userSlice;
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return isReceiver
          ? `+ ${this.calculateAmount(transaction)}$ `
          : `- ${this.calculateAmount(transaction)}$ `;
      case TransactionType.ERC20_APPROVE:
        return (
          <AppTooltip
            className='primary'
            title={<>{`${this.calculateAmount(transaction)}$`}</>}
            arrow
          >
            <Chip
              label={'Big int'}
              sx={{
                backgroundColor: '#800080b3',
                color: 'white',
                padding: '1px 12px',
                borderRadius: '6px',
                height: 'unset',
              }}
            />
          </AppTooltip>
        );
      case TransactionType.MINT_ALPHA:
        return <></>;
    }
  };
  static colorAmount = (transaction) => {
    const { myProfile } = store.getState().userSlice;
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return isReceiver ? '#0F8A6F' : '#D2311B';
    }
  };
  static valueFee = (transaction) => {
    const fee = (Number(transaction.gasPrice) * transaction.gas) / 1e18;
    return FormatUtil.convertCurrency(fee);
  };

  static generateFilterType = (transaction: TransactionDto) => {
    const { myProfile } = store.getState().userSlice;
    const isReceiver = transaction.receiverId === myProfile?.id;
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
  static senderOrReceiver = (transaction) => {
    const { myProfile } = store.getState().userSlice;
    return HelperUtil.getSenderOrReceiver(
      myProfile?.id as any,
      transaction.senderId as any,
      transaction.sender as any,
      transaction.receiver as any
    );
  };

  static getToAddress = (transaction) => {
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return this.senderOrReceiver(transaction)?.evmAddress;
      default:
        return transaction?.networkTransaction?.to;
    }
  };
}
