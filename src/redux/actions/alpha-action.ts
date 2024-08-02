import { AlphaDto, GetAlphaListDto } from '@/dto/alpha-dto/alpha-dto';
import { AppCreate, PageDto, PayloadName } from '@/dto/common.dto';

export type GetAlphaPStatisticsStart = Record<PayloadName, GetAlphaListDto>;

export type GetAlphaPStatisticsSuccess = Record<PayloadName, PageDto<AlphaDto>>;

export type CreateAlphaAction = Record<
  PayloadName,
  AppCreate<AlphaDto, GetAlphaListDto>
>;
