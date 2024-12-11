export interface ErrorData {
  error: string;
  errorCode: string;
  message: string;
}

export interface ErrorResponse {
  status: number;
  data: ErrorData;
}

export enum Sort {
  ASC = 'ASC',
  DESC = 'DESC',
}
export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
}
export interface PageMetaDto {
  page: number;
  take: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}
export interface PageDto<T> {
  data: T[];
  meta: PageMetaDto;
}

export interface QueryListDto {
  page?: number;
  take?: number;
  search?: string;
  orderBy?: string;
  sortBy?: Sort;
}

export interface AbstractTimeEntityDto {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface LineChartIconDto {
  color: string;
}
export type PayloadName = 'payload';

export interface ErrorData {
  error: string;
  errorCode: string;
  message: string;
}

export interface ErrorResponse {
  status: number;
  data: ErrorData;
}

export type ErrorAction = Record<PayloadName, ErrorResponse>;

export interface JWTPayload {
  sub: number;
  username: string;
}

export interface LoginResponse {
  payload: JWTPayload;
  token: string;
  expiresIn: number;
}

export type AppCreate<T1, T2> = {
  data: T1;
  params: T2;
};

export interface RootProps {
  children: React.ReactElement;
}

export enum IRequestStatus {
  SUCCESS = 'SUCCESS',
  REJECTED = 'REJECTED',
  PENDING = 'PENDING',
}

export interface IBalanceExchange {
  asset: string;
  free: string;
  locked: string;
}

export enum IAppStatus {
  APPROVED = 'APPROVED',
  PENDING = 'PENDING',
  REJECTED = 'REJECTED',
}

export enum IExchangeType {
  BINANCE = 'BINANCE',
}
