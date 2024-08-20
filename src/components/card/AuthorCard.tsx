import { CardWhiteShadow } from '@/components/card/Card';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice, updateAuthorList } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { userAuthRequest } from '@/request/user.request';
import {
  Avatar,
  Box,
  Button,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Grid,
  styled,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback } from 'react';
import { HeartFillSvg } from '../svgs/HeartFill';

const StyleAuthorCard = styled(CardWhiteShadow)(({ theme }) => ({
  padding: '0 0 16px',
  boxShadow: '0px 6px 30px 0px #7676761A',
  borderRadius: 8,
  overflow: 'hidden',
}));

const StyleCard = styled(Box)(({ theme }) => ({}));

const StyleCardHeader = styled(CardHeader)(({ theme }) => ({
  padding: 0,
  display: 'block',

  '.MuiCardHeader-avatar': {
    margin: 0,
  },
}));

const StyleCardAvatar = styled(Avatar)(({ theme }) => ({
  margin: '-45px auto 0',
  border: '2px solid #ffffff',
}));

const StyleCardContent = styled(CardContent)(({ theme }) => ({
  padding: '0 15px 16px',
}));

const StyleBoxContentHeader = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  paddingBottom: 16,
  marginBottom: 16,
  borderBottom: '1px solid #EFEFEF',

  h5: {
    fontSize: 24,
    fontWeight: 600,
    lineHeight: '36px',
    letterSpacing: '-0.02em',
    margin: 0,
  },

  p: {
    fontSize: 14,
    fontWeight: 400,
    lineHeight: '21px',
    letterSpacing: '-0.01em',
    textAlign: 'center',
    margin: 0,
  },
}));

const StyleBoxContent = styled(Grid)(() => ({
  fontSize: 10,
  fontWeight: 400,
  lineHeight: '12px',
  letterSpacing: '-0.01em',
  color: '#6F767E',

  p: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: '24px',
    letterSpacing: '0em',
    margin: 0,
  },

  '.token': {
    color: '#22252D',
  },

  '.percent': {
    color: '#0F8A6F',
  },
}));

const StyleCardActions = styled(CardActions)(({ theme }) => ({
  padding: '24px 16px 0',
  display: 'flex',
  justifyContent: 'center',
}));

export const AuthorCard = ({ author }: { author: UserDto }) => {
  const { checkLogin } = useVerifyLogin();
  const t = useTranslations('index');
  const dispatch = useAppDispatch();
  const { myProfile, authorList } = useAppSelector(getUserSlice);

  const checkFavoriteAuthor =
    !!myProfile?.id &&
    !!author?.userFavorite?.followerIds?.includes(myProfile?.id);

  const handleFavoriteAlpha = useCallback(async () => {
    if (!author?.id || !myProfile?.id) return;
    const newFavoriteUserIds = await userAuthRequest.changeFavoriteAuthor(
      author.id,
      checkFavoriteAuthor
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
        snackbarMessage: !checkFavoriteAuthor
          ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
          : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
      })
    );
  }, [author.id, checkFavoriteAuthor, dispatch, myProfile?.id]);

  return (
    <StyleAuthorCard className='cm-hv-card'>
      <StyleCard>
        <CardMedia
          component='img'
          src='/images/cover-image-default.png'
          height='70'
        />
        <StyleCardHeader
          avatar={
            <StyleCardAvatar
              src='/images/avatar_default.png'
              sx={{ width: 90, height: 90 }}
            />
          }
        />
        <StyleCardContent>
          <StyleBoxContentHeader>
            <Typography variant={'h5' as any}>
              {author.name || 'UNKNOWN'}
            </Typography>
            <Typography variant={'body2' as any}>
              {t('favorites_val', {
                value: author?.userFavorite?.followerIds?.length || 0,
              })}
            </Typography>
          </StyleBoxContentHeader>
          <StyleBoxContent container spacing='16px'>
            <Grid item xs={6} sx={{ textAlign: 'center' }}>
              <p className='token'>{`${author.userStatistic?.currentAum || 1000} USDT`}</p>
              {t('AUM')}
            </Grid>
            <Grid item xs={6} sx={{ textAlign: 'center' }}>
              <p className='percent'>{`+${author.userStatistic?.rSinceDOB || 12.68}%`}</p>
              {t('return_since_dob')}
            </Grid>
          </StyleBoxContent>
        </StyleCardContent>
        <StyleCardActions>
          {checkFavoriteAuthor ? (
            <Button
              variant='contained'
              onClick={checkLogin(handleFavoriteAlpha)}
              startIcon={<HeartFillSvg />}
              sx={{
                backgroundColor: '#ff69b4',
                color: 'white',
                '&:hover': {
                  backgroundColor: '#ff1493',
                },
                padding: '10px 20px',
                borderRadius: '8px',
              }}
            >
              {t('remove_favorite')}
            </Button>
          ) : (
            <Button
              className='custom'
              variant='contained'
              onClick={checkLogin(handleFavoriteAlpha)}
            >
              {t('add_to_favorite')}
            </Button>
          )}
        </StyleCardActions>
      </StyleCard>
    </StyleAuthorCard>
  );
};
