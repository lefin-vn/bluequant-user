/* eslint-disable react/no-unescaped-entities */
'use client';

import { useAppSnackbar } from '@/hooks/use-app-snackbar';
import { SnackBarMessage } from '@/redux/slices/layout-slice';
import { AddToFavoriteSuccessSnackbar } from './AddToFavoriteSuccessSnackbar';

export function AppSnackbar() {
  const { snackbarMessage, visibleSnackBarMess, handleClose } =
    useAppSnackbar();

  switch (snackbarMessage) {
    case SnackBarMessage.ADD_TO_FAVORITE_SUCCESS:
      return (
        <AddToFavoriteSuccessSnackbar
          open={visibleSnackBarMess}
          handleClose={handleClose(SnackBarMessage.ADD_TO_FAVORITE_SUCCESS)}
        />
      );

    default:
      return <></>;
  }
}
