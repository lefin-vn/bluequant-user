import {
  BotDto,
  BotUserStatistics,
  GetBotPStatisticsDto,
  GetBotTransactionDto,
} from '@/dto/bot-dto/bot-dto';
import { PageDto, PayloadName } from '@/dto/common.dto';
import { CreateBotState, UpdateBotState } from '../slices/bot-slice';
import { BotAlgorithm } from '@/dto/algorithm';

export type GetBotPStatisticsStart = Record<PayloadName, GetBotPStatisticsDto>;

export type GetBotPStatisticsSuccess = Record<PayloadName, PageDto<BotDto>>;

export type UpdateCreateBotState = Record<PayloadName, CreateBotState>;

export type ChangUpdateBotState = Record<PayloadName, UpdateBotState>;

export type GetAlgorithm = Record<PayloadName, BotAlgorithm[]>;

export type GetBotTransactionStart = Record<PayloadName, GetBotTransactionDto>;

export type GetBotTransactionSuccess = Record<
  PayloadName,
  PageDto<BotUserStatistics>
>;
