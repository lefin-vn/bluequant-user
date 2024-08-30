import { QueryListDto } from '../common.dto';

export interface SearchApiKeyDto extends QueryListDto {
  name?: string;

  isActive?: boolean;

  createdAtFrom?: Date;

  createdAtTo?: Date;

  userId?: number;
}
