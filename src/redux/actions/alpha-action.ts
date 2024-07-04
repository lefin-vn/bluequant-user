import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { GetAlphaListDto } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { AppCreate, PageDto, PayloadName } from '@/dto/common.dto';

export type GetAlphaPStatisticsStart = Record<PayloadName, GetAlphaListDto>;

export type GetAlphaPStatisticsSuccess = Record<
  PayloadName,
  PageDto<AlphaPerformanceDto>
>;

export type CreateAlpha = Record<
  PayloadName,
  AppCreate<AlphaDto, GetAlphaListDto>
>;
