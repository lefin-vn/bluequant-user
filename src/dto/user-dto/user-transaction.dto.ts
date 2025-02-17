import { QueryListDto } from '../common.dto';

export interface SearchUserTransactionDto extends QueryListDto {
  userId?: number;
}
