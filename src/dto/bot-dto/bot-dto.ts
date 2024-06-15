import { AbstractTimeEntityDto } from '../common.dto';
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
