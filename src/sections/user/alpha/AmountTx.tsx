import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { TransactionDto } from '@/dto/transaction-dto/transaction-dto';
import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { HelperUtil } from '@/utils/helper';
import { Chip } from '@mui/material';

export const AmountTx = ({
  userId,
  transaction,
}: {
  userId: number;
  transaction: TransactionDto;
}) => {
  const isReceiver = transaction.receiverId === userId;
  const amount = HelperUtil.calcTxAmount(transaction);

  switch (transaction.type) {
    case TransactionType.BUY_ALPHA:
      return isReceiver ? `+ ${amount}$ ` : `- ${amount}$ `;
    case TransactionType.ERC20_APPROVE:
      return (
        <AppTooltip className='primary' title={<>{`${amount}$`}</>} arrow>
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
