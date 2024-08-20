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
  Divider,
  Grid,
  Stack,
  styled,
  Typography,
} from '@mui/material';
import { ContentCopy } from '@mui/icons-material';
import { useTranslations } from 'next-intl';
import { useCallback } from 'react';
import { HeartFillSvg } from '../svgs/HeartFill';
import { GenerateUtil } from '@/utils/generate';
import Constants from '@/utils/constant';
import { AppTooltip } from '../tooltip/AppTooltip';
import { FormatUtil } from '@/utils/format';
import { NavigationLink } from '../NavigationLink';
import { DeleteIconSvg } from '../svgs/DeleteIcon';
import classNames from 'classnames';
import FavoriteButton from '../button/FavoriteButton';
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
  // paddingBottom: 16,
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
  const checkMyAuthor = myProfile?.id === author?.id;
  const checkFavoriteAuthor =
    !!myProfile?.id &&
    !!author?.userFavorite?.followerIds?.includes(myProfile?.id);
  const caculateAum =
    author.userStatistic?.depositAmount && author.userStatistic?.withdrawAmount
      ? `${FormatUtil.formatCurrency(author.userStatistic?.depositAmount - author.userStatistic?.withdrawAmount)}`
      : '0';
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
          src={
            GenerateUtil.url(author.coverPhoto) || Constants.defaultCoverPhoto
          }
          height='70'
        />
        <StyleCardHeader
          avatar={
            <StyleCardAvatar
              src={
                GenerateUtil.url(author.avatar) || Constants.defaultUserImage
              }
              sx={{ width: 90, height: 90 }}
            />
          }
        />
        <StyleCardContent>
          <StyleBoxContentHeader>
            <NavigationLink
              href={
                checkMyAuthor
                  ? `/my-profile`
                  : `/author/${author.name}_${author.id}`
              }
              style={{ textDecoration: 'none' }}
            >
              <Typography
                variant={'h5' as any}
                sx={{ minHeight: '40px', color: 'black' }}
                className='ellipsis'
              >
                {author.name ? author.name : 'View detail'}
              </Typography>
            </NavigationLink>
          </StyleBoxContentHeader>
          <Stack
            flexDirection='column'
            justifyContent='center'
            alignItems='center'
          >
            <Typography variant={'body2' as any}>
              {t('favorites_val', {
                value: author?.userFavorite?.followerIds?.length || 0,
              })}
            </Typography>
            <Stack justifyContent='center' alignItems='center' mt={1}>
              <Typography
                variant={'body2Semi' as any}
                color='text.primary'
                sx={{ fontSize: '13px' }}
              >
                <AppTooltip
                  className='primary'
                  title={author.evmAddress}
                  arrow
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                  }}
                >
                  <Box
                    onClick={() =>
                      window.open(
                        `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${author.evmAddress}`,
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                    className='hover'
                  >
                    {FormatUtil.ellipsisAddress(author.evmAddress as any)}
                  </Box>
                </AppTooltip>
              </Typography>

              <AppTooltip title={'Copy'} className='primary' arrow>
                <ContentCopy
                  fontSize='small'
                  sx={{ marginLeft: '6px', fontSize: '13px' }}
                  className='hover'
                  onClick={() => {
                    navigator.clipboard.writeText(author?.evmAddress);
                  }}
                />
              </AppTooltip>
            </Stack>
          </Stack>
          <Divider sx={{ margin: '12px 0' }} />
          <StyleBoxContent container spacing='16px'>
            <Grid item xs={6} sx={{ textAlign: 'center' }}>
              <AppTooltip
                title={`${caculateAum} USDT`}
                className='primary'
                arrow
              >
                <Stack direction='row' justifyContent='center'>
                  <Typography
                    className={classNames('token', 'ellipsis')}
                    sx={{ cursor: 'pointer' }}
                  >
                    {`${caculateAum}`}
                  </Typography>
                  <Typography className={'token'}>$ </Typography>
                </Stack>
              </AppTooltip>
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
            <FavoriteButton
              checkMyAuthor={checkMyAuthor}
              startIcon={<DeleteIconSvg />}
              label={t('remove_favorite')}
              onClick={checkLogin(handleFavoriteAlpha)}
            />
          ) : (
            <FavoriteButton
              checkMyAuthor={checkMyAuthor}
              startIcon={<HeartFillSvg />}
              label={t('add_to_favorite')}
              onClick={checkLogin(handleFavoriteAlpha)}
            />
          )}
        </StyleCardActions>
      </StyleCard>
    </StyleAuthorCard>
  );
};
