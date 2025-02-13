export enum ITime {
  ONE_MONTH = 'one_month',
  ONE_WEEK = 'one_week',
  ONE_YEAR = 'one_year',
  SINCE_DOB = 'since_dob',
  ALL = 'all',
  SINCE_TRADING = 'since_trading',
}
export enum StorageFolder {
  alpha = 'alpha',
}

export enum UploadAlphaType {
  alphaConfig = 'ALPHA_CONFIG',
  alphaCode = 'ALPHA_CODE',
}

export const timeMapStatistic: Record<ITime, string> = {
  [ITime.ONE_MONTH]: 'rOneMonth',
  [ITime.ONE_WEEK]: 'rOneWeek',
  [ITime.ONE_YEAR]: 'rOneYear',
  [ITime.SINCE_DOB]: 'rSinceDOB',
  [ITime.ALL]: 'rAll',
  [ITime.SINCE_TRADING]: 'rSinceTrading',
};
