export enum BotAction {
  COPY_BOT,
  RUN_BOT,
  STOP_BOT,
}

export enum BotTabName {
  CHART = 'CHART',
  BOT_STRUCTURE = 'BOT_STRUCTURE',
}

export enum BotSort {
  all = 'all',
  topReturns = 'botStatistic.cumulativeReturn',
  topAum = 'botStatistic.currentAum',
  topPrice = 'price',
  topGeneratedFee = 'botStatistic.cumulativeGeneratedFee',
  topReturnMonth = 'botStatistic.rOneMonth',
  topReturnSinceDOB = 'botStatistic.rSinceDOB',
}

export enum ActiveState {
  Running = 'Running',
  Stopped = 'Stopped',
}

export enum BotStatus {
  REGULAR = 'REGULAR',
  TEMPORARY = 'TEMPORARY',
  FAIL = 'FAIL',
}

export enum BotTransactionStatus {
  RUNNING = 'RUNNING',
  STOPPED = 'STOPPED',
}

export enum BotTransactionAction {
  DEPOSIT = 'DEPOSIT',
  WITHDRAW = 'WITHDRAW',
}
