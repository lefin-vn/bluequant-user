import {
  GetTransactionsDto,
  TransactionDto,
} from '@/dto/transaction-dto/transaction-dto';
import { RootState, useAppSelector } from '../store';
import { createSlice } from '@reduxjs/toolkit';
import {
  GetTransactionsStart,
  GetTransactionsSuccess,
} from '../actions/transaction-action';
import { PageDto } from '@/dto/common.dto';

const sliceName = 'transactionSlice';

type ITransaction = {
  transactions: PageDto<TransactionDto>;
  loading: boolean;
  paramsGetTransactions: GetTransactionsDto;
};

const initialState: ITransaction = {
  transactions: {} as any,
  loading: false,
  paramsGetTransactions: {},
};

const transactionSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getTransactionsStart: (
      state: ITransaction,
      { payload }: GetTransactionsStart
    ) => {
      state.loading = true;
      state.paramsGetTransactions = payload;
    },
    getTransactionsSuccess: (
      state: ITransaction,
      { payload }: GetTransactionsSuccess
    ) => {
      state.transactions = payload;
      state.loading = false;
    },
    getTransactionsError: (state: ITransaction) => {
      state.loading = false;
    },
  },
});

export const getTransactionSlice = (state: RootState): ITransaction =>
  state[sliceName];

export const {
  getTransactionsStart,
  getTransactionsSuccess,
  getTransactionsError,
} = transactionSlice.actions;

export default transactionSlice.reducer;
