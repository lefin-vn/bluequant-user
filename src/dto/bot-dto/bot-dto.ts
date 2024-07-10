import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';

export interface BotDto {
  name: string;
  description: string;
  algorithmId: number;
  tokenWeightsUrl: string;
  ownerId: number;
  owner: UserDto;
}

export interface BotPStatisticDto extends AbstractTimeEntityDto {
  rSinceDOB: number;
  rOneWeek: number;
  rOneMonth: number;
  rThreeMonths: number;
  rOneYear: number;
  sSinceDOB: number;
  sOneWeek: number;
  sOneMonth: number;
  sThreeMonths: number;
  sOneYear: number;
  tSinceDOB: number;
  tOneWeek: number;
  tOneMonth: number;
  tThreeMonths: number;
  tOneYear: number;
  ddSinceDOB: number;
  ddOneWeek: number;
  ddOneMonth: number;
  ddThreeMonths: number;
  ddOneYear: number;
  currentAum: number;
  currentPrice: number;
  botId: number;
  bot: BotDto;
}

export interface GetBotPStatisticsDto extends QueryListDto {
  botName?: string;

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
