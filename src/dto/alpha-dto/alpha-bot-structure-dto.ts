import { AbstractTimeEntityDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';
import { AlphaDto } from './alpha-dto';

export interface AlphaBotStructureDto extends AbstractTimeEntityDto {
  rSinceDOB?: number;
  rOneWeek?: number;
  rOneMonth?: number;
  rThreeMonths?: number;
  rOneYear?: number;
  sSinceDOB?: number;
  sOneWeek?: number;
  sOneMonth?: number;
  sThreeMonths?: number;
  sOneYear?: number;
  tSinceDOB?: number;
  tOneWeek?: number;
  tOneMonth?: number;
  tThreeMonths?: number;
  tOneYear?: number;
  ddSinceDOB?: number;
  ddOneWeek?: number;
  ddOneMonth?: number;
  ddThreeMonths?: number;
  ddOneYear?: number;
  currentAum?: number;
  aumOneMonth?: number;
  currentPrice?: number;
  alphaId?: number;
  alpha?: AlphaDto;
  creator?: UserDto;
  percentage: number;
}
