'use client';

import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { BiggerHeartBorderSvg } from '@/components/svgs/BiggerHeartBorder';
import { BiggerRedHeartBorder } from '@/components/svgs/BiggerRedHeartBorder';
import { botPStatsData } from '@/data/bot-detail-data';
import { useIntlRouter } from '@/navigation';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { ValueDirectionMonthLabelShare } from '@/common/value-direction/ValueDirectionMonthLabel';
import {
  Divider,
  Hidden,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';

const BotDetailSvg = ({
  isRedHeart,
  setIsRedHeart,
}: {
  isRedHeart: boolean;
  setIsRedHeart: any;
}) => {
  const dispatch = useAppDispatch();

  return (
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
      icon={isRedHeart ? <BiggerRedHeartBorder /> : <BiggerHeartBorderSvg />}
      sx={{ cursor: 'pointer' }}
    />
  );
};

const BotCreatorInfo = ({ name }: { name: string }) => {
  const router = useIntlRouter();

  return (
    <Fragment>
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
        {name}
      </Typography>
    </Fragment>
  );
};

// #RESPONSIVE
export const BotDetailInfo = () => {
  const t = useTranslations('index');
  const [isRedHeart, setIsRedHeart] = useState<boolean>(false);

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <CardWhiteShadow sx={{ padding: 3 }}>
      <Stack
        divider={
          <Divider
            orientation={isSmDown ? 'horizontal' : 'vertical'}
            flexItem
          />
        }
        spacing={3}
        direction={isSmDown ? 'column' : 'row'}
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
              <BotDetailSvg
                isRedHeart={isRedHeart}
                setIsRedHeart={setIsRedHeart}
              />
            </AppGrid>
            <AppGrid xs={12}>
              <Typography variant={'h4' as any}>
                {botPStatsData?.bot?.name}
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1}>
                <BotCreatorInfo name={botPStatsData?.creator?.name} />
              </Stack>
            </AppGrid>
          </AppGrid>
        ) : (
          <img
            src='/images/robot-avatar.png'
            width={80}
            height={80}
            alt='bot detail avatar'
          />
        )}
        <AppGrid container rowGap={3}>
          <Fragment>
            <Hidden smDown>
              <AppGrid xs={4} sx={{ pl: 0 }}>
                <Typography variant={'h4' as any}>
                  {botPStatsData?.bot?.name}
                </Typography>
                <Stack spacing={{ xs: 1 }} sx={{ mt: 1.5 }}>
                  <BotCreatorInfo name={botPStatsData?.creator?.name} />
                </Stack>
              </AppGrid>
            </Hidden>
            <AppGrid xs={6} sm={3.5}>
              <Stack direction='column' spacing={0.5}>
                <Typography variant={'body' as any}>
                  {t('total_aum')}
                </Typography>
                <Typography variant={'title1Semi' as any}>
                  {botPStatsData?.currentAum}
                </Typography>
                {botPStatsData?.aumOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={botPStatsData.aumOneMonth}
                  />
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
                >{`${botPStatsData?.rSinceDOB}%`}</Typography>
                {botPStatsData?.rOneMonth && (
                  <ValueDirectionMonthLabelShare
                    percentage={botPStatsData.rOneMonth}
                  />
                )}
              </Stack>
            </AppGrid>
            <Hidden smDown>
              <AppGrid xs={1} sx={{ pr: 0, textAlign: 'end' }}>
                <BotDetailSvg
                  isRedHeart={isRedHeart}
                  setIsRedHeart={setIsRedHeart}
                />
              </AppGrid>
            </Hidden>
          </Fragment>
          <AppGrid xs={12} sx={{ pl: 0, pr: 0 }}>
            <CardDarkGrey sx={{ padding: 2, borderRadius: 1.5 }}>
              <Typography variant={'body2' as any}>{`DOB: TODO`}</Typography>
              <Typography variant={'body2' as any}>
                {botPStatsData?.bot?.description}
              </Typography>
            </CardDarkGrey>
          </AppGrid>
        </AppGrid>
      </Stack>
    </CardWhiteShadow>
  );
};
