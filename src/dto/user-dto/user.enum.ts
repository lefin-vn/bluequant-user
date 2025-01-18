export enum AuthorPageTabName {
  OVERVIEW = 'OVERVIEW',
  CREATED_BOT = 'CREATED_BOT',
  CREATED_ALPHA = 'CREATED_ALPHA',
}

export enum IUserAlphaBtn {
  CREATED_ALPHA = 'created_alpha',
  OWNED_ALPHA = 'owned_alpha',
  ALPHA_HISTORY = 'alpha_history',
}

export enum IUserFavoriteBtn {
  AUTHOR_FAVORITE = 'author_favorite',
  BOT_FAVORITE = 'bot_favorite',
  ALPHA_FAVORITE = 'alpha_favorite',
}

export enum UserBotBtnInterface {
  REGULAR_BOT,
  TEMPORARY_BOT,
}

export enum IUserCreatedBotBtn {
  REGULAR_BOT = 'regular_bot',
  TEMPORARY_BOT = 'temporary_bot',
}

export enum IUserBotBtn {
  CREATED_BOT = 'created_bot',
  COPIED_BOT = 'copied_bot',
}

export enum IUserPageTab {
  OVERVIEW = 'OVERVIEW',
  BOT = 'BOT',
  ALPHA = 'ALPHA',
  FAVORITE = 'FAVORITE',
  WALLET = 'WALLET',
  INVESTMENT = 'INVESTMENT',
  API = 'API',
  HISTORY = 'HISTORY',
  BILLING = 'BILLING',
}

export enum ITopAuthorField {
  botAum = 'botAum',
  alphaAum = 'alphaAum',
  annualizedReturn = 'annualizedReturn',
  cumulativeGeneratedFee = 'cumulativeGeneratedFee',
  alphaGeneratedFee = 'alphaGeneratedFee',
  botAnnualizedReturn = 'botAnnualizedReturn',
  alphaAnnualizedReturn = 'alphaAnnualizedReturn',
}
export enum IBotHistoryField {
  orderId = 'orderId',
  botName = 'bot.name',
  date = 'createdAt',
  origQty = 'origQty',
}
export enum GetUserPStatisticsSort {
  all = 'all',
  botAum = 'userStatistic.botAum',
  alphaAum = 'userStatistic.alphaAum',
  alphaAnnualizedReturn = 'userStatistic.alphaAnnualizedReturn',
  botAnnualizedReturn = 'userStatistic.botAnnualizedReturn',
}

export enum HistoryTab {
  USER = 'USER',
  ALPHA = 'ALPHA',
  BOT = 'BOT',
}
