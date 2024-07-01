import { TransactionType } from './transaction-dto';

export type ErrorTxMetadata = {
  type: TransactionType;
  error: string;
};

export type WriteErrorLogTransactionDto = {
  metadata: string;
};
