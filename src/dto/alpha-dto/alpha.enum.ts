export enum AlphaSort {
  all = 'all',
  topReturns = 'alphaStatistic.cumulativeReturn',
  topAum = 'alphaStatistic.aum',
  topPrice = 'price',
  topGeneratedFee = 'alphaStatistic.cumulativeGeneratedFee',
  topReturnMonth = 'alphaStatistic.rOneMonth',
  topReturnSinceDOB = 'alphaStatistic.rSinceDOB',
  topCorrelation = 'alphaStatistic.correlation',
}

export enum AlphaStatus {
  ALL = 'ALL',
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  FAIL = 'FAIL',
}

export enum BuyAlphaStatus {
  WAIT_LOADING = 'wait_loading',
  WAIT_ACCEPT_TRANSACTION = 'wait_accept_transaction',
  CONFIRM_ACCEPT_TRANSACTION = 'confirm_accept_transaction',
  UPDATE_ALPHA = 'wait_update_alpha',
}

export enum ALPHA_LIST_TYPE {
  SEARCH,
  FAVORITE,
}
