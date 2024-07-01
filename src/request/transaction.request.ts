import { VerifyTransactionDto } from '@/dto/transaction-dto/verify-transaction-dto';
import { AxiosCSRequest } from './base/axios';
import { SSRequest } from './base/server-side';
import { WriteErrorLogTransactionDto } from '@/dto/transaction-dto/write-transaction-error-log-dto';

class TransactionAuthAPI extends AxiosCSRequest {
  verifyTransaction = async (body: VerifyTransactionDto): Promise<any> => {
    return await this.post(`/verify-transaction`, body);
  };

  writeErrorLog = async (body: WriteErrorLogTransactionDto): Promise<any> => {
    return await this.post(`/write-error-log`, body);
  };
}

export const transactionAuthAPI = new TransactionAuthAPI(
  SSRequest.transactionAuthAPIUrl
);
