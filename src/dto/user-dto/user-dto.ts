import { AbstractTimeEntityDto } from '../common.dto';

export interface UserDto extends AbstractTimeEntityDto {
  name: string;
  email: string;
  phoneNumber: string;
  coverPhoto?: string;
  degree: string;
  region: string;
  description: string;
  xUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  avatar?: string;
  evmAddress: string;
  id?: number;
}
