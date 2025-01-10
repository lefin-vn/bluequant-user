import { QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import {
  NetworkTxStatus,
  TransactionFilterType,
  TransactionType,
} from './transaction.enum';
import { AlphaDto } from '../alpha-dto/alpha-dto';

export interface NetworkTransactionDto {
  txHash?: string;
  chainId?: number;
  gas?: number;
  gasPrice?: number;
  transactionLogs?: any;
  status?: NetworkTxStatus;
  to?: string;
}

export interface TransactionDto {
  id: number;
  createdAt: string;
  updatedAt: string;
  type: TransactionType;
  senderId?: number;
  receiverId?: number;
  alphaId?: number;
  networkTransaction?: NetworkTransactionDto;
  sender?: UserDto;
  receiver?: UserDto;
  alpha?: AlphaDto;
}

export interface GetTransactionsDto extends QueryListDto {
  type?: TransactionFilterType | string;
  status?: NetworkTxStatus | string;
  startDate?: Date;
  endDate?: Date;
  userId?: number;
}

export type VerifyTransactionDto = {
  type: TransactionType;
  txHash: string;
};

export enum PaymentFeeStatus {
  WAIT_LOADING = 'wait_loading',
  WAIT_ACCEPT_TRANSACTION = 'wait_accept_transaction',
  CONFIRM_ACCEPT_TRANSACTION = 'confirm_accept_transaction',
  WAIT_UPDATE_BILLING = 'wait_update_billing',
}
