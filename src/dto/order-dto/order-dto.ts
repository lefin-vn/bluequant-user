import { QueryListDto } from '../common.dto';

export enum IOrderStatus {
  NEW = 'NEW',
  PARTIALLY_FILLED = 'PARTIALLY_FILLED',
  FILLED = 'FILLED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
  STOPPED = 'STOPPED',
  LIQUIDATED = 'LIQUIDATED',
  OCO = 'OCO',
}

export enum IOrderSide {
  BUY = 'BUY',
  SELL = 'SELL',
}

export enum ITimeInForce {
  GTC = 'GTC',
  IOC = 'IOC',
  FOK = 'FOK',
  GTX = 'GTX',
}

export enum ITypeTrading {
  LIMIT = 'LIMIT',
  MARKET = 'MARKET',
  STOP_LOSS = 'STOP_LOSS',
  STOP_LOSS_LIMIT = 'STOP_LOSS_LIMIT',
  LIMIT_MAKER = 'LIMIT_MAKER',
  TAKE_PROFIT = 'TAKE_PROFIT',
  TAKE_PROFIT_LIMIT = 'TAKE_PROFIT_LIMIT',
}

export interface IOrderTrade {
  symbol?: string;
  side?: IOrderSide;
  type?: ITypeTrading;
  timeInForce?: ITimeInForce;
  quantity?: number;
  status?: IOrderStatus;
  orderId?: number;
  price?: number;
  executedQty?: number;
  cummulativeQuoteQty?: number;
  origQty?: number;
}

export interface GetOrderDto extends QueryListDto {
  status?: IOrderStatus | string;
  orderId?: number;
  side?: IOrderSide | string;
  type?: ITypeTrading | string;
  symbol?: string;
  userId?: number;
}
