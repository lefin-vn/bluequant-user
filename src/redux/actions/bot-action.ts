import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { GetBotPStatisticsDto } from '@/dto/bot-dto/bot-dto';
import { PageDto, PayloadName } from '@/dto/common.dto';
import { CreateBotState, UpdateBotState } from '../slices/bot-slice';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';

export type GetBotPStatisticsStart = Record<PayloadName, GetBotPStatisticsDto>;

export type GetBotPStatisticsSuccess = Record<
  PayloadName,
  PageDto<BotPStatisticDto>
>;

export type UpdateCreateBotState = Record<PayloadName, CreateBotState>;

export type ChangUpdateBotState = Record<PayloadName, UpdateBotState>;

export type ChangeAlphasChecked = Record<PayloadName, AlphaDto[]>;
