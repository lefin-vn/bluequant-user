export enum GetAlphaPStatisticsSort {
  all = 'all',
  topReturns = 'alphaPerformance.cumulativeReturn',
  topAum = 'alphaPerformance.currentAum',
  topPrice = 'price',
  topGeneratedFee = 'alphaPerformance.cumulativeGeneratedFee',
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

export enum ALPHA_LIST_TYPE {
  SEARCH,
  FAVORITE,
}
