import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';

export interface UserDto extends AbstractTimeEntityDto {
  name?: string;
  email?: string;
  phoneNumber?: string;
  coverPhoto?: string;
  degree?: string;
  region?: string;
  description?: string;
  bio?: string;
  xUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  avatar?: string;
  evmAddress?: string;
  id?: number;
  userFavorite?: UserFavoriteDto;
  userStatistic?: UserStatisticDto;
  isEmailVerify?: boolean;
}

export interface GetAuthorListDto extends QueryListDto {
  name?: string;

  userIds?: number[];
  // orderBy:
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

export interface UserStatisticDto extends AbstractTimeEntityDto {
  rSinceDOB?: number;
  rOneWeek?: number;
  rOneMonth?: number;
  rThreeMonth?: number;
  rOneYear?: number;
  sSinceDOB?: number;
  sOneWeek?: number;
  sOneMonth?: number;
  sThreeMonth?: number;
  sOneYear?: number;
  tSinceDOB?: number;
  tOneWeek?: number;
  tOneMonth?: number;
  tThreeMonth?: number;
  tOneYear?: number;
  ddSinceDOB?: number;
  ddOneWeek?: number;
  ddOneMonth?: number;
  ddThreeMonth?: number;
  ddOneYear?: number;
  aum?: number;
  aumOneMonth?: number;
  cumulativeReturn?: number;
  cumulativeGeneratedFee?: number;
  depositAmount?: number;
  withdrawAmount?: number;
  userId: number;
  user?: UserDto;
  botAum: number;
  alphaAum: number;
  alphaAnnualizedReturn: number;
  botAnnualizedReturn: number;
  alphaGeneratedFee: number;
}

export interface UserFavoriteDto extends AbstractTimeEntityDto {
  userId?: number;

  /**ids mà follow userId (bị động của user ID) */
  followerIds?: number[];

  /**ids mà userId follow (chủ động của user ID) */
  userFollowerIds?: number[];

  alphaIds?: number[];

  botIds?: number[];
}

export interface TopAuthorDto extends AbstractTimeEntityDto {
  id?: number;
  userId?: number;
  user?: UserDto;
  botAum?: number;
  alphaAum?: number;
  cumulativeReturn?: number;
  cumulativeGeneratedFee?: number;
  alphaAnnualizedReturn: number;
  botAnnualizedReturn: number;
  alphaGeneratedFee: number;
}
