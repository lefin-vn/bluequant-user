import { all } from 'redux-saga/effects';
import { createSlice } from '@reduxjs/toolkit';
import {
  OpenModalFullLayout,
  OpenSnackBarMessage,
} from '../actions/layout-action';
import { RootState } from '../store';
import { BotDto } from '@/dto/bot-dto/bot-dto';

export enum ModalLayout {
  CREATE_BOT = 'CREATE_BOT',
  UPDATE_BOT = 'UPDATE_BOT',
  SUGGEST_LOGIN = 'SUGGEST_LOGIN',
  NOTIFICATION_EMAIL = 'NOTIFICATION_EMAIL',
}

export enum SnackBarMessage {
  ADD_TO_FAVORITE_SUCCESS = 'ADD_TO_FAVORITE_SUCCESS',
  REMOVE_FAVORITE_SUCCESS = 'REMOVE_FAVORITE_SUCCESS',
  COPY_SUCCESS = 'COPY_SUCCESS',
}

export type ILayoutSlice = {
  modalLayout: ModalLayout;
  visibleModalLayout: boolean;
  snackbarMessage: SnackBarMessage;
  visibleSnackBarMess: boolean;
  isHideMainContent: boolean;
};

const initialState: ILayoutSlice = {
  modalLayout: ModalLayout.CREATE_BOT,
  visibleModalLayout: false,
  snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
  visibleSnackBarMess: false,
  isHideMainContent: false,
};

const sliceName = 'layoutSlice';

const layoutSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    setModalFullLayout: (
      state: ILayoutSlice,
      { payload }: OpenModalFullLayout
    ) => {
      state.modalLayout = payload.modalLayout;
      state.visibleModalLayout = payload.visible;
      state.isHideMainContent =
        payload.isHideMainContent != undefined
          ? payload.isHideMainContent
          : state.visibleModalLayout
            ? true
            : false;
    },

    setSnackBarMessage: (
      state: ILayoutSlice,
      { payload }: OpenSnackBarMessage
    ) => {
      state.snackbarMessage = payload.snackbarMessage;
      state.visibleSnackBarMess = payload.visible;
    },
  },
});

export const getLayoutSlice = (state: RootState): ILayoutSlice =>
  state[sliceName];

export const { setModalFullLayout, setSnackBarMessage } = layoutSlice.actions;

export default layoutSlice.reducer;
