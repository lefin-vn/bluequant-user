export enum BotAction {
  COPY_BOT,
  RUN_BOT,
  STOP_BOT,
}

export enum BotTabName {
  CHART = 'CHART',
  BOT_STRUCTURE = 'BOT_STRUCTURE',
}

export enum GetBotPStatisticsSort {
  all = 'all',
  topReturns = 'botPerformance.cumulativeReturn',
  topAum = 'botPerformance.currentAum',
  topPrice = 'price',
  topGeneratedFee = 'botPerformance.cumulativeGeneratedFee',
}

export enum ActiveState {
  Running = 'Running',
  Stoped = 'Stoped',
}

export enum BotStatus {
  REGULAR = 'REGULAR',
  TEMPORARY = 'TEMPORARY',
}

export enum BotTransactionStatus {
  RUNNING = 'RUNNING',
  STOPPED = 'STOPPED',
}

export enum BotTransactionAction {
  DEPOSIT = 'DEPOSIT',
  WITHDRAW = 'WITHDRAW',
}
