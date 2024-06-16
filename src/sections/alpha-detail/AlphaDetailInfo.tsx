'use client';

import { CardDarkGrey, CardWhiteShadow } from '@/components/Card';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useRouter } from '@/navigation';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import {
  Divider,
  Hidden,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useTranslations } from 'next-intl';
import { useContext, useState } from 'react';

export function AlphaDetailInfo() {
  const t = useTranslations('index');
  const [isRedHeart, setIsRedHeart] = useState<boolean>(false);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { alpha } = useContext(ServerSideContext);
  const alphaPerformance = alpha?.alphaPerformance;

  const dispatch = useAppDispatch();
  const router = useRouter();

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
              <img
                src='/images/robot-avatar.png'
                width={80}
                height={80}
                alt='bot detail avatar'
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
          <Box>
            <img
              src='/images/robot-avatar.png'
              width={80}
              height={80}
              alt='alpha detail avatar'
            />
          </Box>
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
            </AppGrid>
          </Hidden>
          <AppGrid xs={6} sm={3.5}>
            <Stack direction='column' spacing={0.5}>
              <Typography variant={'body' as any}>
                {t('label_total_aum')}
              </Typography>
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
                      <span>{t('span_this_month')}</span>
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
                      <span>{t('span_this_month')}</span>
                    </Typography>
                  </Stack>
                )}
            </Stack>
          </AppGrid>
          <AppGrid xs={6} sm={3.5}>
            <Stack direction='column' spacing={0.5}>
              <Typography variant={'body' as any}>
                {t('label_returns_since_dob')}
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
                      <span>{t('span_this_month')}</span>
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
                      <span>{t('span_this_month')}</span>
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
        </AppGrid>
      </Stack>
    </CardWhiteShadow>
  );
}
