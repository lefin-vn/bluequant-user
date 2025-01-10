import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import { AlphaStatus } from './alpha.enum';

export interface AlphaDto extends AbstractTimeEntityDto {
  favorite?: boolean;
  name?: string;
  description?: string;
  configPath?: File;
  codePath?: File;
  price?: number;
  url?: string;
  dob?: Date;
  pnlPath?: string;
  id?: number;
  creatorId?: number;
  ownerId?: number;
  creator?: UserDto;
  status?: AlphaStatus;
  owner?: UserDto;
  isSelling?: boolean;
  avatar?: string;
  slug?: string;
  tokenId?: number;
  // relationship
  alphaStatistic?: AlphaStatisticDto;
}

export interface AlphaStatisticDto extends AbstractTimeEntityDto {
  rSinceDOB?: number;
  rOneWeek?: number;
  rOneMonth?: number;
  rThreeMonths?: number;
  rOneYear?: number;
  rAll?: number;
  sSinceDOB?: number;
  sOneWeek?: number;
  sOneMonth?: number;
  sThreeMonths?: number;
  sOneYear?: number;
  sAll?: number;
  tSinceDOB?: number;
  tOneWeek?: number;
  tOneMonth?: number;
  tThreeMonths?: number;
  tOneYear?: number;
  tAll?: number;
  ddSinceDOB?: number;
  ddOneWeek?: number;
  ddOneMonth?: number;
  ddThreeMonths?: number;
  ddOneYear?: number;
  ddAll?: number;
  aum?: number;
  aumOneMonth?: number;
  alphaId?: number;
  creator?: UserDto;
  annualizedReturn?: number;
  generatedFee?: number;
  correlation?: number;
}

export interface AlphaBotStructureDto extends AbstractTimeEntityDto {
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
  aum?: number;
  aumOneMonth?: number;
  alphaId?: number;
  alpha?: AlphaDto;
  creator?: UserDto;
  percentage: number;
}

export interface SearchAlphaDto extends QueryListDto {
  alphaName?: string;

  status?: AlphaStatus;
  creatorId?: number;
  ownerId?: number;

  isSelling?: boolean;
  isMinted?: boolean;

  // AUM
  fromAum?: number;
  toAum?: number;

  // PRICE
  fromPrice?: number;
  toPrice?: number;

  // SINCE_DOB
  sinceDOBFrom?: Date;
  sinceDOBTo?: Date;

  // RETURN
  rSinceDOBFrom?: number;
  rSinceDOBTo?: number;

  rOneWeekFrom?: number;
  rOneWeekTo?: number;

  rOneMonthFrom?: number;
  rOneMonthTo?: number;

  rThreeMonthsFrom?: number;
  rThreeMonthsTo?: number;

  rOneYearFrom?: number;
  rOneYearTo?: number;

  // SHARPE
  sSinceDOBFrom?: number;
  sSinceDOBTo?: number;

  sOneWeekFrom?: number;
  sOneWeekTo?: number;

  sOneMonthFrom?: number;
  sOneMonthTo?: number;

  sThreeMonthsFrom?: number;
  sThreeMonthsTo?: number;

  sOneYearFrom?: number;
  sOneYearTo?: number;

  // TURN_OVER
  tSinceDOBFrom?: number;
  tSinceDOBTo?: number;
  tOneWeekFrom?: number;
  tOneWeekTo?: number;
  tOneMonthFrom?: number;
  tOneMonthTo?: number;
  tThreeMonthsFrom?: number;
  tThreeMonthsTo?: number;
  tOneYearFrom?: number;
  tOneYearTo?: number;

  // DRAWDOWN
  ddSinceDOBFrom?: number;
  ddSinceDOBTo?: number;
  ddOneWeekFrom?: number;
  ddOneWeekTo?: number;
  ddOneMonthFrom?: number;
  ddOneMonthTo?: number;
  ddThreeMonthsFrom?: number;
  ddThreeMonthsTo?: number;
  ddOneYearFrom?: number;
  ddOneYearTo?: number;
}
