import { QueryListDto } from '../common.dto';
import { AlphaStatus } from './alpha.enum';

export interface SearchAlphaDto extends QueryListDto {
  alphaName?: string;

  status?: AlphaStatus;
  creatorId?: number;
  ownerId?: number;

  isSelling?: boolean;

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
