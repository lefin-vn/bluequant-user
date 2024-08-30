import FavoriteButton from '@/components/button/FavoriteButton';
import { DeleteIconSvg } from '@/components/svgs/DeleteIcon';
import { HeartFillSvg } from '@/components/svgs/HeartFill';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice, updateAuthorList } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { userAuthRequest } from '@/request/user.request';
import { GenerateUtil } from '@/utils/generate';
import { CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback, useState } from 'react';
import { StyleCardActions } from './style';

export const AuthorCardActionBottom = ({ author }: { author: UserDto }) => {
  const t = useTranslations('index');
  const [loading, setLoading] = useState(false);
  const { checkLogin } = useVerifyLogin();
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useAppDispatch();

  const isFavorite =
    !!myProfile?.id &&
    !!author?.userFavorite?.followerIds?.includes(myProfile?.id);

  const handleFavoriteAlpha = useCallback(async () => {
    if (!author?.id || !myProfile?.id) return;
    setLoading(true);

    const newFavoriteUserIds = await userAuthRequest.changeFavoriteAuthor(
      author.id,
      isFavorite
    );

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
    <StyleCardActions>
      {isFavorite ? (
        <FavoriteButton
          isMyProfile={GenerateUtil.isMyProfile(myProfile?.id, author?.id)}
          startIcon={loading ? '' : <DeleteIconSvg />}
          label={
            loading ? <CircularProgress size={20} /> : t('remove_favorite')
          }
          onClick={checkLogin(handleFavoriteAlpha)}
        />
      ) : (
        <FavoriteButton
          isMyProfile={GenerateUtil.isMyProfile(myProfile?.id, author?.id)}
          startIcon={loading ? '' : <HeartFillSvg />}
          label={
            loading ? <CircularProgress size={20} /> : t('add_to_favorite')
          }
          onClick={checkLogin(handleFavoriteAlpha)}
        />
      )}
    </StyleCardActions>
  );
};
