import { PageDto, PayloadName } from '@/dto/common.dto';
import {
  GetTransactionsDto,
  TransactionDto,
} from '@/dto/transaction-dto/transaction-dto';

export type GetTransactionsStart = Record<PayloadName, GetTransactionsDto>;

export type GetTransactionsSuccess = Record<
  PayloadName,
  PageDto<TransactionDto>
>;
