import { QueryListDto } from '../common.dto';

export enum TransactionType {
  ERC20_APPROVE = 'ERC20_APPROVE',
  BUY_ALPHA = 'BUY_ALPHA',
}

export enum NetworkTxStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAIL = 'FAIL',
}

export enum TActiveState {
  BUY_ALPHA = 'BUY_ALPHA',
  SELL_ALPHA = 'SELL_ALPHA',
  APPROVE = 'APPROVE',
}

export enum TransactionActionType {
  BUY = 'BUY',
  APPROVE = 'APPROVE',
  SELL = 'SELL',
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

export interface UserTransactionDto {
  name: string;
  evmAddress: string;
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
  sender?: UserTransactionDto;
  receiver?: UserTransactionDto;
}

export interface GetTransactionsDto extends QueryListDto {
  filterType?: TransactionActionType | string;
  status?: NetworkTxStatus | string;
  startDate?: Date;
  endDate?: Date;
}
