import { createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

const sliceName = 'alphaFavoriteSlice';

type IAlphaFavorite = {
  alphaFavorite: number[];
  loading: boolean;
  errorMessage?: string;
};

const initialState: IAlphaFavorite = {
  alphaFavorite: [],
  loading: false,
  errorMessage: undefined,
};

const alphaFavoriteSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    getAlphaFavoriteStart: (state: IAlphaFavorite) => {
      state.loading = true;
    },
    getAlphaFavoriteSuccess: (
      state: IAlphaFavorite,
      { payload }: { payload: number[] }
    ) => {
      state.alphaFavorite = payload;
      state.loading = false;
    },
    getAlphaFavoriteError: (state: IAlphaFavorite) => {
      state.loading = false;
    },
  },
});

export const getAlphaFavoriteSlice = (state: RootState): IAlphaFavorite =>
  state[sliceName];

export const {
  getAlphaFavoriteStart,
  getAlphaFavoriteSuccess,
  getAlphaFavoriteError,
} = alphaFavoriteSlice.actions;

export default alphaFavoriteSlice.reducer;
