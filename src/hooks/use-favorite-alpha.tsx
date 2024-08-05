import { getAlphaFavoriteSuccess } from '@/redux/slices/alpha-slice';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { alphaAuthRequest } from '@/request/alpha.request';
import { useCallback } from 'react';

export const useFavoriteAlpha = () => {
  const dispatch = useAppDispatch();

  const handleFavoriteAlpha = useCallback(
    async (alphaFavorite: number[], alphaId?: number) => {
      if (!alphaId) return;
      const newAlphaIds = await alphaAuthRequest.changeFavoriteAlpha(
        alphaId,
        alphaFavorite.includes(alphaId)
      );
      dispatch(getAlphaFavoriteSuccess(newAlphaIds));
      dispatch(
        setSnackBarMessage({
          visible: true,
          snackbarMessage: !alphaFavorite.includes(alphaId)
            ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
            : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
        })
      );
    },
    [dispatch]
  );

  return {
    handleFavoriteAlpha,
  };
};
