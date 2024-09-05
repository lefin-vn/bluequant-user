export enum GetAlphaPStatisticsSort {
  all = 'all',
  topReturns = 'alphaStatistic.cumulativeReturn',
  topAum = 'alphaStatistic.currentAum',
  topPrice = 'price',
  topGeneratedFee = 'alphaStatistic.cumulativeGeneratedFee',
  topReturnMonth = 'alphaStatistic.rOneMonth',
}

export enum AlphaStatus {
  ALL = 'ALL',
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export enum BuyAlphaStatus {
  WAIT_ACCEPT_TRANSACTION = 'wait_accept_transaction',
  CONFIRM_ACCEPT_TRANSACTION = 'confirm_accept_transaction',
  UPDATE_ALPHA = 'wait_update_alpha',
}

export enum AlphaListType {
  SEARCH,
  FAVORITE,
}

export enum AlphaListScreen {
  MARKETPLACE,
}
