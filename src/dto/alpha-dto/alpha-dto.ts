import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import { AlphaStatus } from './alpha.enum';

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
  isSelling?: boolean;
  avatar?: string;
  slug?: string;
  tokenId?: number;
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
  currentAum?: number;
  aumOneMonth?: number;
  currentPrice?: number;
  alphaId?: number;
  alpha?: AlphaDto;
  creator?: UserDto;
  percentage: number;
}

export interface GetAlphaListDto extends QueryListDto {
  alphaName?: string;

  status?: AlphaStatus;
  creatorId?: number;
  ownerId?: number;

  isSelling?: boolean;
  isMinted?: boolean;

  // AUM
  cAumFrom?: number;
  cAumTo?: number;

  // PRICE
  cPriceFrom?: number;
  cPriceTo?: number;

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

  // DRAWDOWN
  ddSinceDOBFrom?: number;
  ddSinceDOBTo?: number;
}
