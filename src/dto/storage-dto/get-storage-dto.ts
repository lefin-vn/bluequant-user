import { StorageFolder } from './storage.enum';

export interface GetStorageDto {
  p: string;
  f: StorageFolder;
}

export interface GetStorageResponse {
  object: string;
}
