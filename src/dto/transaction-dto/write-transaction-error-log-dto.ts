import { TransactionType } from './enum';

export type ErrorTxMetadata = {
  type: TransactionType;
  error: string;
};

export type WriteErrorLogTransactionDto = {
  metadata: string;
};
