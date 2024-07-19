export enum BotAction {
  COPY_BOT,
  RUN_BOT,
}

export enum BotTabName {
  CHART = 'CHART',
  BOT_STRUCTURE = 'BOT_STRUCTURE',
}

export enum GetBotPStatisticsSort {
  all = 'all',
  topReturns = 'cumulativeReturn',
  topAum = 'currentAum',
  topPrice = 'currentPrice',
  topGeneratedFee = 'cumulativeGeneratedFee',
}

export enum ActiveState {
  Running = 'Running',
  Stoped = 'Stoped',
}

export enum BotStatus {
  REGULAR = 'REGULAR',
  TEMPORARY = 'TEMPORARY',
}
