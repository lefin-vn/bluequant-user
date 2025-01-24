export enum NetworkTxStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAIL = 'FAIL',
  ALL = 'ALL',
}

export enum TransactionType {
  ERC20_APPROVE = 'ERC20_APPROVE',
  BUY_ALPHA = 'BUY_ALPHA',
  MINT_ALPHA = 'MINT_ALPHA',
  TOKEN_WITHDRAW = 'TOKEN_WITHDRAW',
  MINT_BOT = 'MINT_BOT',
  UPDATE_ALPHA = 'UPDATE_ALPHA',
  PAYMENT_FEE = 'PAYMENT_FEE',
}

export enum TransactionFilterType {
  BUY = 'BUY',
  APPROVE = 'APPROVE',
  SELL = 'SELL',
}

export enum TransactionTableType {
  ERC20_APPROVE = 'ERC20_APPROVE',
  BUY_ALPHA = 'BUY_ALPHA',
  SELL_ALPHA = 'SELL_ALPHA',
  MINT_ALPHA = 'MINT_ALPHA',
  UPDATE_ALPHA = 'UPDATE_ALPHA',
}

export enum ITransactionBtn {
  ALL = 'ALL',
  BUY = 'BUY',
  SELL = 'SELL',
  APPROVE = 'APPROVE',
  INVEST = 'INVEST',
  DIVEST = 'DIVEST',
}
