export enum UploadAlphaType {
  alphaConfig = 'ALPHA_CONFIG',
  alphaCode = 'ALPHA_CODE',
}

export interface UploadFileAlphaDto {
  type: UploadAlphaType;
  uploadFiles: File[];
}

export enum BuyAlphaStatus {
  WAIT_ACCEPT_TRANSACTION = 'wait_accept_transaction',
  CONFIRM_ACCEPT_TRANSACTION = 'confirm_accept_transaction',
  UPDATE_ALPHA = 'wait_update_alpha',
}
