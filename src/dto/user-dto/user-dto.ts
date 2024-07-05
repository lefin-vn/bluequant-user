import { AbstractTimeEntityDto } from '../common.dto';

export interface UserDto extends AbstractTimeEntityDto {
  name: string;
  email: string;
  phoneNumber: string;
  degree: string;
  region: string;
  description: string;
  twitterUrl: string;
  instagramUrl: string;
  avatar: string;
  evmAddress: string;
  id?: number;
}
