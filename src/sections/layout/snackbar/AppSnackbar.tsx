/* eslint-disable react/no-unescaped-entities */
'use client';

import { useAppSnackbar } from '@/hooks/use-app-snackbar';
import { SnackBarMessage } from '@/redux/slices/layout-slice';
import { AddToFavoriteSuccessSnackbar } from './AddToFavoriteSuccessSnackbar';
import { RemoveFavoriteSuccessSnackbar } from './RemoveFavoriteSuccessSnackbar';
import { CopyToClipboardSuccessfullySnackbar } from './CopyToClipboardSuccessfullySnackbar';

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
    case SnackBarMessage.REMOVE_FAVORITE_SUCCESS:
      return (
        <RemoveFavoriteSuccessSnackbar
          open={visibleSnackBarMess}
          handleClose={handleClose(SnackBarMessage.REMOVE_FAVORITE_SUCCESS)}
        />
      );

    case SnackBarMessage.COPY_SUCCESS:
      return (
        <CopyToClipboardSuccessfullySnackbar
          open={visibleSnackBarMess}
          handleClose={handleClose(SnackBarMessage.COPY_SUCCESS)}
        />
      );
    default:
      return <></>;
  }
}
