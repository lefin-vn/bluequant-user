import { AbstractTimeEntityDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import { AlphaStatus } from './get-alpha-performance-statistics-dto';

export interface AlphaDto extends AbstractTimeEntityDto {
  name?: string;
  description?: string;
  configPath?: File;
  codePath?: File;
  price?: number;
  url?: string;
  pnlUrl?: string;
  feeUrl?: string;
  aumUrl?: string;
  id?: number;
  tokenWeightsUrl?: string;
  creatorId?: number;
  ownerId?: number;
  creator?: UserDto;
  status?: AlphaStatus;
  owner?: UserDto;
  alphaPerformance?: AlphaPerformanceDto;
  isFileXml?: boolean;
  isForSale?: boolean;
  avatar?: string;
}

export interface AlphaPerformanceDto extends AbstractTimeEntityDto {
  rSinceDOB?: number;
  rOneWeek?: number;
  rOneMonth?: number;
  rThreeMonths?: number;
  rOneYear?: number;
  sSinceDOB?: number;
  sOneWeek?: number;
  sOneMonth?: number;
  sThreeMonths?: number;
  sOneYear?: number;
  tSinceDOB?: number;
  tOneWeek?: number;
  tOneMonth?: number;
  tThreeMonths?: number;
  tOneYear?: number;
  ddSinceDOB?: number;
  ddOneWeek?: number;
  ddOneMonth?: number;
  ddThreeMonths?: number;
  ddOneYear?: number;
  currentAum?: number;
  aumOneMonth?: number;
  currentPrice?: number;
  alphaId?: number;
  alpha?: AlphaDto;
  creator?: UserDto;
}
