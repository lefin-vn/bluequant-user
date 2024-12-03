import { IExchangeType, QueryListDto } from '../common.dto';

export interface SearchApiKeyDto extends QueryListDto {
  name?: string;
  isActive?: string;
  createdAtFrom?: Date;
  createdAtTo?: Date;
  userId?: number;
  startAt?: string;
  endAt?: string;
  exchange?: IExchangeType;
}
