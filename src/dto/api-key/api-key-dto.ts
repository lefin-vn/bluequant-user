import { AbstractTimeEntityDto } from '../common.dto';

export interface ApiKeyDto extends AbstractTimeEntityDto {
  exchange: string;
  name: string;
  apiKey: string;
  secretKey: string;
  passphrase: string;
  isActive: any;
  id: number;
  createdAt: string;
}
