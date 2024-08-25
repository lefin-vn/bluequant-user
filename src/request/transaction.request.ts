import {
  GetTransactionsDto,
  VerifyTransactionDto,
} from '@/dto/transaction-dto/transaction-dto';
import { WriteErrorLogTransactionDto } from '@/dto/transaction-dto/write-transaction-error-log-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';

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

class TransactionAPI extends AxiosCSRequest {
  searchTransaction = async (params: GetTransactionsDto): Promise<any> => {
    return await this.get(`/search`, params);
  };
}

export const transactionAPI = new TransactionAPI(SSRequest.transactionAPIUrl);

export const transactionAuthAPI = new TransactionAuthAPI(
  SSRequest.transactionAPIUrl + '-auth'
);
