import { AlphaDto, AlphaStatisticDto } from '../alpha-dto/alpha-dto';
import {
  AbstractTimeEntityDto,
  IAppStatus,
  IExchangeType,
  IRequestStatus,
  QueryListDto,
} from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import { BotStatus, BotTransactionStatus } from './bot.enum';

export interface BotDto {
  name?: string;
  description?: string;
  algorithmId?: number;
  tokenWeightsUrl?: string;
  ownerId?: number;
  owner?: UserDto;
  status?: BotStatus;
  approveStatus?: IAppStatus;
  price?: number;
  dob?: Date;
  alphaIds?: number[];
  slug?: string;
  avatar?: string;
  id?: number;
  creator?: UserDto;
  botStatistic?: BotStatisticDto;
  createdAt?: string;
  compositions?: BotCompositions[];
  botUserStatistics?: BotUserStatistic[];
  posPath?: string;
  pnlPath?: string;
  creatorId?: number;
}

export interface BotCompositions extends AbstractTimeEntityDto {
  botId: number;
  alphaId: number;
  value?: number;
  alpha: AlphaDto;
  alphaStatistic?: AlphaStatisticDto;
  bot?: BotDto;
  aum?: string;
  createdAt?: string;
}

export interface BotStatisticDto extends AbstractTimeEntityDto {
  rSinceDOB?: number;
  rOneWeek?: number;
  rOneMonth?: number;
  rThreeMonth?: number;
  rOneYear?: number;
  rAll?: number;
  sSinceDOB?: number;
  sOneWeek?: number;
  sOneMonth?: number;
  sThreeMonth?: number;
  sOneYear?: number;
  sAll?: number;

  tSinceDOB?: number;
  tOneWeek?: number;
  tOneMonth?: number;
  tThreeMonth?: number;
  tOneYear?: number;
  tAll?: number;

  ddSinceDOB?: number;
  ddOneWeek?: number;
  ddOneMonth?: number;
  ddThreeMonth?: number;
  ddOneYear?: number;
  ddAll?: number;

  aum?: number;
  annualizedReturn?: number;
  aumOneMonth?: number;
  botId?: number;
}

export interface SearchBotDto extends QueryListDto {
  botName?: string;
  status?: BotStatus;
  isApproved?: boolean;
  creatorId?: number;

  botIds?: number[];

  userCopiedId?: number;
  jobSimulationStatus?: IRequestStatus;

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

export interface BotUserStatistic extends AbstractTimeEntityDto {
  id: number;
  userId?: number;
  botId?: number;
  totalDeposit: number;
  totalTrade: number;
  status: BotTransactionStatus;
  lastDateRun: string;
  lastDateStop: string;
  exchange: IExchangeType;
  pnl: number;
  lastSevenDays: number;
  bot?: BotDto;
  tradeInfo: TradeInfoDto;
}

export interface BotTransactionDetailDto extends BotUserStatistic {
  aum: string;
  currentMonthFeeStatistic: MonthFeeStatisticDto;
}
export interface MonthFeeStatisticDto {
  botUserStatisticId: 250;
  totalFeeAlpha: string;
  feePlatform: string;
  feeBot: string;
  totalProfit: string;
}
export interface TradeInfoDto {
  aum: number;
  totalBalanceTrade: string;
  totalTrade: number;
  profit: string;
  profitRate: number;
  totalFee: string;
  currentBalance: string;
  amountUnTrade: string;
}

export interface GetBotTransactionDto extends QueryListDto {
  botName?: string;
  status?: BotTransactionStatus;
  userId?: number;
}

export interface BotAlgorithm {
  id: number;
  name: string;
}
