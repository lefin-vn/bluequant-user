import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getMyProfileSuccess, getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { userFavoriteAuthRequest } from '@/request/user-favotite.request';
import { cloneDeep } from 'lodash';
import { useCallback } from 'react';

export const useFavoriteAlpha = () => {
  const dispatch = useAppDispatch();
  const { myProfile } = useAppSelector(getUserSlice);

  const handleFavoriteAlpha = useCallback(
    async (alphaFavorite: number[], alphaId?: number) => {
      if (!alphaId) return;
      const newAlphaIds = await userFavoriteAuthRequest.changeFavoriteAlpha(
        alphaId,
        alphaFavorite.includes(alphaId)
      );
      if (myProfile) {
        const newMyProfile = cloneDeep(myProfile);
        if (!newMyProfile.userFavorite) {
          newMyProfile.userFavorite = { alphaIds: newAlphaIds };
        } else {
          newMyProfile.userFavorite.alphaIds = newAlphaIds;
        }
        dispatch(getMyProfileSuccess(newMyProfile));
      }
      dispatch(
        setSnackBarMessage({
          visible: true,
          snackbarMessage: !alphaFavorite.includes(alphaId)
            ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
            : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
        })
      );
    },
    [dispatch, myProfile]
  );

  return {
    handleFavoriteAlpha,
  };
};
