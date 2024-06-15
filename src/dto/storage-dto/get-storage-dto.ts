export enum StorageFolder {
  alpha = 'alpha',
}

export interface GetStorageDto {
  p: string;
  f: StorageFolder;
}

export interface GetStorageResponse {
  object: string;
}
