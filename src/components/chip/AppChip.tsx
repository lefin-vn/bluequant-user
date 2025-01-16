import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import {
  BotStatus,
  BotTransactionAction,
  BotTransactionStatus,
} from '@/dto/bot-dto/bot.enum';
import { IAppStatus } from '@/dto/common.dto';
import { IOrderSide, IOrderStatus } from '@/dto/order-dto/order-dto';
import {
  NetworkTxStatus,
  TransactionTableType,
} from '@/dto/transaction-dto/transaction.enum';
import { UserFeeStatus } from '@/dto/user-fee/user-fee.enum';
import { Chip, styled } from '@mui/material';

export const defaultStyleChipStatus: any = {
  fontWeight: '600',
  height: 'unset',
  color: '#fff',
  borderRadius: '6px',
  padding: '1px 12px',
};

// Hàm tạo Chip tùy chỉnh dựa trên trạng thái
const createStatusChip = (
  statusMap: Record<string, string>,
  colorMap: Record<string, string>
) => {
  return styled(Chip)(({ theme }) => {
    const styles = defaultStyleChipStatus;

    // Thêm kiểu nền cho từng trạng thái
    Object.keys(statusMap).forEach((key) => {
      styles[`&.${statusMap[key]}`] = {
        background: colorMap[key],
      };
    });

    return styles;
  });
};

// color
const networkTxColors = {
  [NetworkTxStatus.PENDING]: '#E45F35',
  [NetworkTxStatus.SUCCESS]: '#0F8A6F',
  [NetworkTxStatus.FAIL]: '#D2311B',
};
const UserFeeColors = {
  [UserFeeStatus.PENDING]: '#E45F35',
  [UserFeeStatus.CREATED]: '#0F8A6F',
  [UserFeeStatus.PAID]: '#D2311B',
  [UserFeeStatus.NO_FEE]: '#674ee594',
};
const contractDtoColors = {
  [BotTransactionStatus.RUNNING]: '#0F8A6F',
  [BotTransactionStatus.STOPPED]: '#D2311B',
};

const transactionTableTypeColors = {
  [TransactionTableType.BUY_ALPHA]: '#1976d2',
  [TransactionTableType.SELL_ALPHA]: '#D2311B',
  [TransactionTableType.ERC20_APPROVE]: '#E45F35',
  [TransactionTableType.MINT_ALPHA]: '#674ee594',
  [TransactionTableType.UPDATE_ALPHA]: '#ff007691',
};

const alphaStatusColors = {
  [AlphaStatus.PENDING]: '#E45F35',
  [AlphaStatus.APPROVE]: '#0F8A6F',
  [AlphaStatus.REJECT]: '#D2311B',
  [AlphaStatus.FAIL]: '#D2311B',
};

const botStatusColors = {
  [BotStatus.TEMPORARY]: '#E45F35',
  [BotStatus.REGULAR]: '#0F8A6F',
  [BotStatus.FAIL]: '#D2311B',
};

const BotApproveStatusColors = {
  [IAppStatus.REJECTED]: '#D2311B',
};

const userActionColors = {
  [BotTransactionAction.WITHDRAW]: '#E45F35',
  [BotTransactionAction.DEPOSIT]: '#0F8A6F',
};

const orderSideColors = {
  [IOrderSide.BUY]: '#0F8A6F',
  [IOrderSide.SELL]: '#D2311B',
};

const orderStatusColors = {
  [IOrderStatus.FILLED]: '#1976d2',
  [IOrderStatus.EXPIRED]: '#D2311B',
  [IOrderStatus.NEW]: '#0F8A6F',
  [IOrderStatus.STOPPED]: '#E45F35',
  [IOrderStatus.REJECTED]: '#ff007691',
};

export const ChipAlphaStatus = createStatusChip(AlphaStatus, alphaStatusColors);

export const ChipBotStatus = createStatusChip(BotStatus, botStatusColors);
export const ChipBotApproveStatus = createStatusChip(
  IAppStatus,
  BotApproveStatusColors
);

export const ChipNetworkTxStatus = createStatusChip(
  NetworkTxStatus,
  networkTxColors
);

export const ChipInvestmentStatus = createStatusChip(
  BotTransactionStatus,
  contractDtoColors
);

export const ChipTransactionTableType = createStatusChip(
  TransactionTableType,
  transactionTableTypeColors
);

export const UserActionChip = createStatusChip(
  BotTransactionAction,
  userActionColors
);

export const OrderSideChip = createStatusChip(IOrderSide, orderSideColors);

export const OrderStatusChip = createStatusChip(
  IOrderStatus,
  orderStatusColors
);

export const UserFeeStatusChip = createStatusChip(UserFeeStatus, UserFeeColors);
