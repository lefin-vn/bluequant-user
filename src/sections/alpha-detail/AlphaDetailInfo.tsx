'use client';

import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';

import { DialogChangeAlphaAvatar } from '@/components/avatar/ChangeAlphaAvatar';
import { ChipAlphaMarket } from '@/components/chip/AppChip';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalMintAlpha } from '@/components/modal/ModalMintAlpha';
import { ModalUpdateAlphaInfo } from '@/components/modal/ModalUpdateAlphaInfo';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import {
  getAlphaFavoriteSlice,
  getAlphaFavoriteSuccess,
} from '@/redux/slices/alpha-favorite-slice';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { HelperUtil } from '@/utils/helper';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import {
  Avatar,
  avatarClasses,
  Badge,
  boxClasses,
  Button,
  Divider,
  Hidden,
  LinearProgress,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useTranslations } from 'next-intl';
import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ModalUpdateOnchain } from '@/components/modal/ModalUpdateOnchain';

const AlphaImage = ({ alphaDetailData, openChangeAvatar, canEdit }) => {
  return canEdit ? (
    <Box
      sx={{
        position: 'relative',
        display: 'inline-block',
        height: 100,
        cursor: 'pointer',
        [`&:hover .${boxClasses.root}`]: {
          opacity: 1,
        },
        [`&:hover .${avatarClasses.root}`]: {
          filter: 'brightness(50%)',
        },
      }}
      onClick={openChangeAvatar}
    >
      <Avatar
        alt={'alpha avatar'}
        src={
          GenerateUtil.url(alphaDetailData.avatar) ||
          Constants.defaultAlphaImage
        }
        sx={{
          width: 100,
          height: 100,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
          opacity: 0,
          transition: 'opacity 0.2s ease-in-out',
        }}
      >
        <img
          src='/images/camera.png'
          width={25}
          height={25}
          alt='camera icon'
        />
      </Box>
    </Box>
  ) : (
    <Avatar
      src={
        GenerateUtil.url(alphaDetailData.avatar) || Constants.defaultAlphaImage
      }
      sx={{
        width: 100,
        height: 100,
      }}
    />
  );
};

export function AlphaDetailInfo() {
  const t = useTranslations('index');
  const [loading, setLoading] = useState<boolean>(true);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const {
    open: visibleChangeAvatar,
    handleClose: closeChangeAvatar,
    handleOpen: openChangeAvatar,
  } = useVisible();
  const {
    open: visibleModalAlphaInfo,
    handleClose: closeModalAlphaInfo,
    handleOpen: openModalAlphaInfo,
  } = useVisible();
  const {
    open: visibleModalMintAlpha,
    handleClose: closeModalMintAlpha,
    handleOpen: openModalMintAlpha,
  } = useVisible();
  const {
    open: visibleModalUpdateOnchain,
    handleClose: closeModalUpdateOnchain,
    handleOpen: openModalUpdateOnchain,
  } = useVisible();
  const { myProfile } = useAppSelector(getUserSlice);
  const { alpha, setAlpha } = useContext(ServerSideContext);
  const alphaPerformance = alpha?.alphaPerformance;
  const dispatch = useAppDispatch();
  const router = useIntlRouter();
  const canEdit = HelperUtil.isOwnerAlpha(myProfile?.id, alpha as any);
  const { alphaFavorite } = useAppSelector(getAlphaFavoriteSlice);
  const { checkLogin } = useVerifyLogin();
  useEffect(() => {
    const getAlphaDetailData = async () => {
      try {
        const res = await alphaRequest.alphaDetail(alpha?.id);
        setAlpha(res);
      } catch (error) {
        console.error('Error fetching alpha detail:', error);
      } finally {
        setLoading(false);
      }
    };
    getAlphaDetailData();
  }, []);

  const handleFavorite = useCallback(async () => {
    if (!alpha?.id) return;
    const newAlphaIds = await alphaAuthRequest.changeFavoriteAlpha(
      alpha.id,
      alphaFavorite.includes(alpha.id)
    );
    dispatch(getAlphaFavoriteSuccess(newAlphaIds));
    dispatch(
      setSnackBarMessage({
        visible: true,
        snackbarMessage: !alphaFavorite.includes(alpha.id)
          ? SnackBarMessage.ADD_TO_FAVORITE_SUCCESS
          : SnackBarMessage.REMOVE_FAVORITE_SUCCESS,
      })
    );
  }, [alpha?.id, alphaFavorite, dispatch]);

  const isFavorite = useMemo(() => {
    console.log(alpha?.id);
    console.log(!alpha?.id ? false : alphaFavorite.includes(alpha?.id));
    return !alpha?.id ? false : alphaFavorite.includes(alpha?.id);
  }, [alpha?.id, alphaFavorite]);

  if (loading) {
    return <LinearProgress sx={{ marginBottom: 2 }} />;
  }

  return (
    <CardWhiteShadow sx={{ padding: 3 }}>
      <Stack
        divider={
          <Divider
            orientation={isSmDown ? 'horizontal' : 'vertical'}
            flexItem
          />
        }
        spacing={2.875}
        direction={{ xs: 'column', sm: 'row' }}
      >
        {isSmDown ? (
          <AppGrid container rowGap={3}>
            <AppGrid xs={6}>
              {canEdit ? (
                <Badge
                  overlap='circular'
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={<BadgeCameraSvg />}
                  onClick={openChangeAvatar}
                  sx={{ cursor: 'pointer' }}
                >
                  <Avatar
                    alt={'alpha avatar'}
                    src={
                      GenerateUtil.url(alpha?.avatar) ||
                      Constants.defaultAlphaImage
                    }
                    sx={{
                      width: 100,
                      height: 100,
                    }}
                  />
                </Badge>
              ) : (
                <Avatar
                  src={
                    GenerateUtil.url(alpha?.avatar) ||
                    Constants.defaultAlphaImage
                  }
                  sx={{
                    width: 100,
                    height: 100,
                  }}
                />
              )}
            </AppGrid>
            <AppGrid xs={6} sx={{ pr: 0, textAlign: 'end' }}>
              <AppSvgIcon
                height={40}
                width={40}
                onClick={checkLogin(() => handleFavorite())}
                icon={
                  isFavorite ? (
                    <BiggerRedHeartBorder />
                  ) : (
                    <BiggerHeartBorderSvg />
                  )
                }
              />
            </AppGrid>
            <AppGrid xs={12}>
              <Typography variant={'h5' as any}>{alpha?.name}</Typography>
              <Stack spacing={{ xs: 1 }} sx={{ mt: 0.5 }}>
                <img
                  src='/images/robot-avatar.png'
                  width={27}
                  height={27}
                  alt='creator avatar'
                />
                <Typography
                  variant={'body1Medium' as any}
                  sx={{ cursor: 'pointer' }}
                  onClick={() => router.push(`/author/example`)}
                >
                  {alpha?.creator?.name}
                </Typography>
              </Stack>
            </AppGrid>
          </AppGrid>
        ) : (
          <AlphaImage
            alphaDetailData={alpha}
            openChangeAvatar={openChangeAvatar}
            canEdit={canEdit}
          />
        )}

        <AppGrid container columnSpacing={{ xs: 0, sm: 5 }} rowGap={3}>
          <Hidden smDown>
            <AppGrid xs={4} sx={{ pl: 0 }}>
              <Typography variant={'h4' as any}>{alpha?.name}</Typography>
              <Stack spacing={{ xs: 1 }} sx={{ mt: 1.5 }}>
                <img
                  src='/images/robot-avatar.png'
                  width={27}
                  height={27}
                  alt='creator avatar'
                />
                <Typography
                  variant={'body1Medium' as any}
                  sx={{ cursor: 'pointer' }}
                  onClick={() => router.push(`/author/example`)}
                >
                  {alpha?.creator?.name}
                </Typography>
              </Stack>
              <Stack
                flexDirection={'row'}
                gap={1}
                alignItems={'center'}
                mt={2}
                flex={1}
              >
                <ChipAlphaMarket
                  sx={{ padding: 1, width: '100%' }}
                  label={alpha?.status}
                  className={alpha?.status}
                />
              </Stack>
            </AppGrid>
          </Hidden>
          <AppGrid xs={6} sm={3.5}>
            <Stack direction='column' spacing={0.5}>
              <Typography variant={'body' as any}>{t('total_aum')}</Typography>
              <Typography variant={'title1Semi' as any}>
                {alphaPerformance?.currentAum}
              </Typography>
              {alphaPerformance?.aumOneMonth &&
                alphaPerformance.aumOneMonth >= 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowUpwardIcon
                      sx={{ color: '#0F8A6F' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#0F8A6F' }}>
                        {`${alphaPerformance.aumOneMonth}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
              {alphaPerformance?.aumOneMonth &&
                alphaPerformance.aumOneMonth < 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowDownwardIcon
                      sx={{ color: '#D2311B' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#D2311B' }}>
                        {`${alphaPerformance.aumOneMonth}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
            </Stack>
          </AppGrid>
          <AppGrid xs={6} sm={3.5}>
            <Stack direction='column' spacing={0.5}>
              <Typography variant={'body' as any}>
                {t('returns_since_dob')}
              </Typography>
              <Typography
                variant={'title1Semi' as any}
              >{`${alphaPerformance?.rSinceDOB}%`}</Typography>
              {alphaPerformance?.rOneMonth &&
                alphaPerformance.rOneMonth >= 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowUpwardIcon
                      sx={{ color: '#0F8A6F' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#0F8A6F' }}>
                        {`${alphaPerformance.rOneMonth}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
              {alphaPerformance?.rOneMonth &&
                alphaPerformance.rOneMonth < 0 && (
                  <Stack alignItems='center' spacing={0.5}>
                    <ArrowDownwardIcon
                      sx={{ color: '#D2311B' }}
                      fontSize='small'
                    />
                    <Typography variant={'sub' as any} align='center'>
                      <span style={{ color: '#D2311B' }}>
                        {`${alphaPerformance.rOneMonth}% `}
                      </span>
                      <span>{t('this_month')}</span>
                    </Typography>
                  </Stack>
                )}
            </Stack>
          </AppGrid>
          <Hidden smDown>
            <AppGrid xs={1} sx={{ pr: 0, textAlign: 'end' }}>
              <AppSvgIcon
                height={40}
                width={40}
                onClick={checkLogin(() => handleFavorite())}
                icon={
                  isFavorite ? (
                    <BiggerRedHeartBorder />
                  ) : (
                    <BiggerHeartBorderSvg />
                  )
                }
              />
            </AppGrid>
          </Hidden>
          <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
            <CardDarkGrey sx={{ padding: 2, borderRadius: 1.5 }}>
              <Typography variant={'body2' as any}>{`DOB: TODO`}</Typography>
              <Typography variant={'body2' as any}>
                {alpha?.description}
              </Typography>
            </CardDarkGrey>
          </AppGrid>
          {canEdit && (
            <>
              <Button
                variant='contained'
                className='custom'
                sx={{ width: '100px' }}
                onClick={openModalAlphaInfo}
              >
                {t('edit')}
              </Button>
              {!alpha?.tokenId && (
                <AppTooltip
                  disabled={alpha?.status == AlphaStatus.APPROVE}
                  className='primary'
                  title='Must wait for admin approval to be enabled'
                  arrow
                >
                  <Box>
                    <Button
                      variant='contained'
                      className='custom'
                      sx={{ width: '120px', marginLeft: '10px' }}
                      disabled={alpha?.status !== AlphaStatus.APPROVE}
                      onClick={openModalMintAlpha}
                    >
                      {t('mint_alpha')}
                    </Button>
                  </Box>
                </AppTooltip>
              )}

              {alpha?.tokenId && (
                <Button
                  variant='contained'
                  className='custom'
                  sx={{ width: '160px', marginLeft: '10px' }}
                  onClick={openModalUpdateOnchain}
                >
                  {t('update_on-chain')}
                </Button>
              )}

              <ModalUpdateOnchain
                open={visibleModalUpdateOnchain}
                handleClose={closeModalUpdateOnchain}
                alpha={alpha}
                setAlpha={setAlpha}
              />

              <ModalMintAlpha
                open={visibleModalMintAlpha}
                handleClose={closeModalMintAlpha}
                alpha={alpha}
                setAlpha={setAlpha}
              />
              <ModalUpdateAlphaInfo
                open={visibleModalAlphaInfo}
                handleClose={closeModalAlphaInfo}
                alpha={alpha}
                setAlpha={setAlpha}
              />
            </>
          )}
        </AppGrid>
      </Stack>
      <DialogChangeAlphaAvatar
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        alphaName={alpha?.name}
        id={alpha?.id}
        setAlpha={setAlpha}
      />
    </CardWhiteShadow>
  );
}
