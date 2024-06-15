import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsDto } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import { PageDto, PayloadName } from '@/dto/common.dto';
import { CreateBotState, UpdateBotState } from '../slices/bot-slice';

export type GetBotPStatisticsStart = Record<PayloadName, GetBotPStatisticsDto>;

export type GetBotPStatisticsSuccess = Record<
  PayloadName,
  PageDto<BotPStatisticDto>
>;

export type UpdateCreateBotState = Record<PayloadName, CreateBotState>;

export type ChangUpdateBotState = Record<PayloadName, UpdateBotState>;
