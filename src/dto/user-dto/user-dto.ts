import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export interface UserDto extends AbstractTimeEntityDto {
  username?: string;
  email?: string;
  password?: string;
  name?: string;
  avatar?: string;
  coverPhoto?: string;
  status?: UserStatus;
  facebookUrl?: string;
  xUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  evmAddress?: string;
  isSupperAdmin?: boolean;
  isEmailVerify?: boolean;
  roleId?: number;
  slug?: string;
  bio?: string;

  // RELATIONSHIP
  userFavorite?: UserFavoriteDto;
  userStatistic?: UserStatisticDto;
}

export interface GetAuthorListDto extends QueryListDto {
  name?: string;

  userIds?: number[];

  isCreatorBot?: boolean;
  isCreatorAlpha?: boolean;
  // orderBy:
  // AUM
  cAumFrom?: number;
  cAumTo?: number;

  // ANNUALIZED
  alphaAnnualizedReturnFrom?: number;
  alphaAnnualizedReturnTo?: number;

  botAnnualizedReturnFrom?: number;
  botAnnualizedReturnTo?: number;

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
