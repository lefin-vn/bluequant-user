import { QueryListDto } from '../common.dto';
import { IExchangeTYPE } from '../user-dto/user.enum';

export interface SearchApiKeyDto extends QueryListDto {
  name?: string;
  isActive?: string;
  createdAtFrom?: Date;
  createdAtTo?: Date;
  userId?: number;
  startAt?: string;
  endAt?: string;
  exchange?: IExchangeTYPE;
}
