import FavoriteButton from '@/components/button/FavoriteButton';
import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { UserDto } from '@/dto/user-dto/user-dto';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice, updateAuthorList } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { userAuthRequest } from '@/request/user.request';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import { CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { StyleCardActions } from './style';
import { userFavoriteAuthRequest } from '@/request/user-favotite.request';

export const AuthorCardActionBottom = ({ author }: { author: UserDto }) => {
  const t = useTranslations('index');
  const [loading, setLoading] = useState(false);
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useAppDispatch();

  const isFavorite =
    !!myProfile?.id &&
    !!author?.userFavorite?.followerIds?.includes(myProfile?.id);

  const handleFavoriteAlpha = useCallback(async () => {
    if (!author?.id || !myProfile?.id) return;
    setLoading(true);

    const newFavoriteUserIds =
      await userFavoriteAuthRequest.changeFavoriteAuthor(author.id, isFavorite);

    dispatch(
      updateAuthorList({
        authorId: author.id,
        newFollowerIds: newFavoriteUserIds,
      })
    );

    dispatch(
      setSnackBarMessage({
        visible: true,
        snackbarMessage: !isFavorite
          ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
          : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
      })
    );
    setLoading(false);
  }, [author.id, isFavorite, dispatch, myProfile?.id]);

  return (
    <StyleCardActions onClick={(e) => e.preventDefault()}>
      {isFavorite ? (
        <FavoriteButton
          isMyProfile={GenerateUtil.isMyProfile(myProfile?.id, author?.id)}
          startIcon={loading ? '' : <DeleteIconSvg />}
          label={
            loading ? <CircularProgress size={20} /> : t('remove_favorite')
          }
          onClick={() => HelperUtil.checkLogin(handleFavoriteAlpha)}
        />
      ) : (
        <FavoriteButton
          isMyProfile={GenerateUtil.isMyProfile(myProfile?.id, author?.id)}
          startIcon={loading ? '' : <HeartFillSvg />}
          label={
            loading ? <CircularProgress size={20} /> : t('add_to_favorite')
          }
          onClick={() => HelperUtil.checkLogin(handleFavoriteAlpha)}
        />
      )}
    </StyleCardActions>
  );
};
