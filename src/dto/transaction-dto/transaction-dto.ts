import { QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';

export enum NetworkTxStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAIL = 'FAIL',
}

export enum TransactionType {
  ERC20_APPROVE = 'ERC20_APPROVE',
  BUY_ALPHA = 'BUY_ALPHA',
}

export enum TransactionFilterType {
  BUY = 'BUY',
  APPROVE = 'APPROVE',
  SELL = 'SELL',
}

export enum TransactionTableType {
  ERC20_APPROVE = 'ERC20_APPROVE',
  BUY_ALPHA = 'BUY_ALPHA',
  SELL_ALPHA = 'SELL_ALPHA',
}

export enum ITransactionBtn {
  ALL = 'ALL',
  BUY = 'BUY',
  SELL = 'SELL',
  APPROVE = 'APPROVE',
  INVEST = 'INVEST',
  DIVEST = 'DIVEST',
}
export interface NetworkTransactionDto {
  txHash?: string;
  chainId?: number;
  gas?: number;
  gasPrice?: number;
  transactionLogs?: any;
  status?: NetworkTxStatus;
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
}

export interface GetTransactionsDto extends QueryListDto {
  filterType?: TransactionFilterType | string;
  status?: NetworkTxStatus | string;
  startDate?: Date;
  endDate?: Date;
}
