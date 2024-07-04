import { VerifyTransactionDto } from '@/dto/transaction-dto/verify-transaction-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { WriteErrorLogTransactionDto } from '@/dto/transaction-dto/write-transaction-error-log-dto';
import { GetTransactionsDto } from '@/dto/transaction-dto/transaction-dto';

class TransactionAuthAPI extends AxiosCSRequest {
  verifyTransaction = async (body: VerifyTransactionDto): Promise<any> => {
    return await this.post(`/verify-transaction`, body);
  };

  writeErrorLog = async (body: WriteErrorLogTransactionDto): Promise<any> => {
    return await this.post(`/write-error-log`, body);
  };

  myTransaction = async (params: GetTransactionsDto): Promise<any> => {
    return await this.get(`/my-transactions`, params);
  };
}

export const transactionAuthAPI = new TransactionAuthAPI(
  SSRequest.transactionAuthAPIUrl
);
