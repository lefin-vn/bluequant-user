'use client';

import { CardDarkGrey, CardWhiteShadow } from '@/components/Card';
import { AppGrid } from '@/components/Grid';

import { DialogChangeAvatar } from '@/components/avatar/ChangeAvatarAlpha';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useContext, useEffect, useState } from 'react';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { alphaRequest } from '@/request/alpha.request';
import { GenerateUtil } from '@/utils/generate';
import Constants from '@/utils/constant';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import {
  Avatar,
  Button,
  Divider,
  Hidden,
  LinearProgress,
  Theme,
  Typography,
  avatarClasses,
  boxClasses,
  useMediaQuery,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useTheme } from '@mui/material/styles';
import { useTranslations } from 'next-intl';
import { ModalUpdateAlphaInfo } from '@/components/modal/ModalUpdateAlphaInfo';

const AlphaImage = ({ alphaDetailData, openChangeAvatar, canEdit }) => {
  return canEdit() ? (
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
        alt={'user avatar'}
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
      src={Constants.defaultAlphaImage}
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
  const [isRedHeart, setIsRedHeart] = useState<boolean>(false);
  const [alphaDetailData, setAlphaDetailData] = useState({
    name: '',
    creator: {
      name: '',
    },
    avatar: '',
    owner: {
      name: '',
    },
    creatorId: 0,
    ownerId: 0,
  });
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
  const { myProfile } = useAppSelector(getUserSlice);
  const { alpha } = useContext(ServerSideContext);
  const alphaPerformance = alpha?.alphaPerformance;
  const dispatch = useAppDispatch();
  const router = useIntlRouter();
  const theme = useTheme();
  const canEdit = () => {
    if (alphaDetailData?.owner === null) {
      if (myProfile?.id === alphaDetailData?.creatorId) {
        return true;
      }
      return false;
    } else {
      if (alphaDetailData?.ownerId === alphaDetailData?.creatorId) {
        return true;
      }
      return false;
    }
  };
  useEffect(() => {
    const getAlphaDetailData = async () => {
      try {
        const res = await alphaRequest.alphaDetail(alpha?.id);
        setAlphaDetailData(res);
      } catch (error) {
        console.error('Error fetching alpha detail:', error);
      } finally {
        setLoading(false);
      }
    };
    getAlphaDetailData();
  }, []);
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
              <AlphaImage
                alphaDetailData={alphaDetailData}
                openChangeAvatar={openChangeAvatar}
                canEdit={canEdit}
              />
            </AppGrid>
            <AppGrid xs={6} sx={{ pr: 0, textAlign: 'end' }}>
              <AppSvgIcon
                height={40}
                width={40}
                onClick={() => {
                  setIsRedHeart(!isRedHeart);
                  dispatch(
                    setSnackBarMessage({
                      visible: true,
                      snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                    })
                  );
                }}
                icon={
                  isRedHeart ? (
                    <BiggerRedHeartBorder />
                  ) : (
                    <BiggerHeartBorderSvg />
                  )
                }
              />
            </AppGrid>
            <AppGrid xs={12}>
              <Typography variant={'h5' as any}>
                {alphaDetailData?.name}
              </Typography>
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
                  {alphaDetailData?.creator?.name}
                </Typography>
              </Stack>
            </AppGrid>
          </AppGrid>
        ) : (
          <AlphaImage
            alphaDetailData={alphaDetailData}
            openChangeAvatar={openChangeAvatar}
            canEdit={canEdit}
          />
        )}

        <AppGrid container columnSpacing={{ xs: 0, sm: 5 }} rowGap={3}>
          <Hidden smDown>
            <AppGrid xs={4} sx={{ pl: 0 }}>
              <Typography variant={'h4' as any}>
                {alphaDetailData?.name}
              </Typography>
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
                  {alphaDetailData?.creator?.name}
                </Typography>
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
                onClick={() => {
                  setIsRedHeart(!isRedHeart);
                  dispatch(
                    setSnackBarMessage({
                      visible: true,
                      snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                    })
                  );
                }}
                icon={
                  isRedHeart ? (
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
                {alphaPerformance?.alpha?.description}
              </Typography>
            </CardDarkGrey>
          </AppGrid>
          {canEdit() && (
            <>
              <Button
                variant='contained'
                className='custom'
                sx={{ width: '100px' }}
                onClick={openModalAlphaInfo}
              >
                {t('edit')}
              </Button>
              <ModalUpdateAlphaInfo
                open={visibleModalAlphaInfo}
                handleClose={closeModalAlphaInfo}
                alpha={alphaDetailData}
                setData={setAlphaDetailData}
              />
            </>
          )}
        </AppGrid>
      </Stack>
      <DialogChangeAvatar
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        alphaName={alphaDetailData?.name}
        id={alpha?.id}
        setData={setAlphaDetailData}
      />
    </CardWhiteShadow>
  );
}
