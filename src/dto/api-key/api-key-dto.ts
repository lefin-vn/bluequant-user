import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';

export interface ApiKeyDto extends AbstractTimeEntityDto {
  exchange: string;

  name: string;

  apiKey: string;

  secretKey: string;

  passphrase: string;
}

export interface SearchApiKeyDto extends QueryListDto {
  name?: string;

  isActive?: boolean;

  createdAtFrom?: Date;

  createdAtTo?: Date;

  userId?: number;
}
