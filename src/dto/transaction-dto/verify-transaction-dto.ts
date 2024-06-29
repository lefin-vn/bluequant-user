import { TransactionType } from './transaction-dto';

export type VerifyTransactionDto = {
  type: TransactionType;
  txHash: string;
};
