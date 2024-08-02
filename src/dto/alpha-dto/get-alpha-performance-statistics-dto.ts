import { QueryListDto } from '../common.dto';

export enum GetAlphaPStatisticsSort {
  all = 'all',
  topReturns = 'alphaPerformance.cumulativeReturn',
  topAum = 'alphaPerformance.currentAum',
  topPrice = 'price',
  topGeneratedFee = 'alphaPerformance.cumulativeGeneratedFee',
}

export enum AlphaStatus {
  ALL = 'ALL',
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export interface GetAlphaListDto extends QueryListDto {
  alphaName?: string;

  status?: AlphaStatus;
  creatorId?: number;
  ownerId?: number;

  isSelling?: boolean;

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
