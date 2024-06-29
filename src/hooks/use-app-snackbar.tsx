import {
  SnackBarMessage,
  getLayoutSlice,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useCallback } from 'react';

export function useAppSnackbar() {
  const { snackbarMessage, visibleSnackBarMess } =
    useAppSelector(getLayoutSlice);

  const dispatch = useAppDispatch();

  const handleClose = useCallback(
    (snackbarMessage: SnackBarMessage) => () => {
      dispatch(setSnackBarMessage({ visible: false, snackbarMessage }));
    },
    []
  );

  return {
    snackbarMessage,
    visibleSnackBarMess,
    handleClose,
  };
}
