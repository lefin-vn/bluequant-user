import { AbstractTimeEntityDto, QueryListDto } from '../common.dto';
import { UserDto } from '../user-dto/user-dto';

export interface IBlogDto extends AbstractTimeEntityDto {
  summary: string;
  content: string;
  imageListPath: string[];
  isPublic?: boolean;
  user?: UserDto;
}

export interface SearchBlogDto extends QueryListDto {
  userId?: string;
  alphaId?: string;
  botId?: string;
  name?: string;
}
