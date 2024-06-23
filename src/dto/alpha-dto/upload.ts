export enum UploadAlphaType {
  alphaConfig = 'ALPHA_CONFIG',
  alphaCode = 'ALPHA_CODE',
}

export interface UploadFileAlphaDto {
  type: UploadAlphaType;
  uploadFiles: File[];
}
