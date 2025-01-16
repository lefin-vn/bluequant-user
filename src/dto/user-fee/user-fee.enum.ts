export enum UserFeeStatus {
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  PAID = 'PAID',
  NO_FEE = 'NO_FEE',
}

export const UserFeeStatusLabelMap: Record<UserFeeStatus, string> = {
  [UserFeeStatus.NO_FEE]: 'no_fee',
  [UserFeeStatus.PAID]: 'paid',
  [UserFeeStatus.PENDING]: 'pending',
  [UserFeeStatus.CREATED]: 'created',
};
