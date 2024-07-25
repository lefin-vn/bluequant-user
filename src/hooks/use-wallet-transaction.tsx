import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { TransactionDto } from '@/dto/transaction-dto/transaction-dto';
import {
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import { Chip } from '@mui/material';

export function useWalletTransaction() {
  const { myProfile } = useAppSelector(getUserSlice);
  const calculateAmount = (transaction) => {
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
  const valueAmount = (transaction) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return isReceiver
          ? `+ ${calculateAmount(transaction)}$ `
          : `- ${calculateAmount(transaction)}$ `;
      case TransactionType.ERC20_APPROVE:
        return (
          <AppTooltip
            className='primary'
            title={<>{`${calculateAmount(transaction)}$`}</>}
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
  const colorAmount = (transaction) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return isReceiver ? '#0F8A6F' : '#D2311B';
    }
  };
  const valueFee = (transaction) => {
    const fee = (Number(transaction.gasPrice) * transaction.gas) / 1e18;
    return FormatUtil.convertCurrency(fee);
  };

  const generateFilterType = (transaction: TransactionDto) => {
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
  const senderOrReceiver = (transaction) => {
    return HelperUtil.getSenderOrReceiver(
      myProfile?.id as any,
      transaction.senderId as any,
      transaction.sender as any,
      transaction.receiver as any
    );
  };

  const getToAddress = (transaction) => {
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        return senderOrReceiver(transaction)?.evmAddress;
      default:
        return transaction?.networkTransaction?.to;
    }
  };
  return {
    calculateAmount,
    valueAmount,
    colorAmount,
    valueFee,
    getToAddress,
    generateFilterType,
    senderOrReceiver,
  };
}
