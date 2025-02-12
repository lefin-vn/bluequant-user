import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getMyProfileSuccess, getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { userFavoriteAuthRequest } from '@/request/user-favotite.request';
import { cloneDeep } from 'lodash';
import { useCallback } from 'react';

export const useFavoriteBot = () => {
  const dispatch = useAppDispatch();
  const { myProfile } = useAppSelector(getUserSlice);

  const handleFavoriteBot = useCallback(
    async (botFavorite: number[], botId?: number) => {
      if (!botId) return;
      const newBotIds = await userFavoriteAuthRequest.changeFavoriteBot(
        botId,
        botFavorite.includes(botId)
      );
      if (myProfile) {
        const newMyProfile = cloneDeep(myProfile);
        if (!newMyProfile.userFavorite) {
          newMyProfile.userFavorite = { botIds: newBotIds };
        } else {
          newMyProfile.userFavorite.botIds = newBotIds;
        }
        dispatch(getMyProfileSuccess(newMyProfile));
      }

      dispatch(
        setSnackBarMessage({
          visible: true,
          snackbarMessage: !botFavorite.includes(botId)
            ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
            : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
        })
      );
    },
    [dispatch, myProfile]
  );

  return {
    handleFavoriteBot,
  };
};
