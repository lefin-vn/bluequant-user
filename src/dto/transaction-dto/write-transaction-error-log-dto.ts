import { TransactionType } from './transaction.enum';

export type ErrorTxMetadata = {
  type: TransactionType;
  error: string;
};

export type WriteErrorLogTransactionDto = {
  metadata: string;
};
