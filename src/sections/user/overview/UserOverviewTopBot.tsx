'use client';

import { AppGrid } from '@/components/Grid';
import { getBotListStart, getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { BotCard } from '@/sections/bot-list/BotCard';
import {
  Box,
  Button,
  Hidden,
  Stack,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Swiper, SwiperSlide } from 'swiper/react';

import { EmptyData } from '@/components/EmptyData';
import { BoxSwiperHorizontal } from '@/components/swiper/BoxSwiper';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useDispatch } from 'react-redux';
import 'swiper/css';
import { NavigationLink } from '@/components/NavigationLink';

export function UserOverviewTopBot({ isMyProfile, relativePathUrl }) {
  const { botList } = useAppSelector(getBotSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const dispatch = useDispatch();

  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <Stack
      direction='column'
      gap={1.5}
      sx={{
        mt: isSmDown ? 1 : 5,
        ...(!isSmDown && {
          background: '#FCFCFC',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
        }),
      }}
    >
      <Typography variant={'title1Semi' as any}>{t('top_bot')}</Typography>
      <Hidden smDown>
        <AppGrid container spacing={2} minWidth={600}>
          {!botList?.data || botList?.data?.length == 0 ? (
            <EmptyData />
          ) : (
            botList?.data?.map((item, index) => (
              <AppGrid key={index} xs={6}>
                <BotCard bot={item} isMyProfile={isMyProfile} isOverview />
              </AppGrid>
            ))
          )}
        </AppGrid>
      </Hidden>
      <Hidden smUp>
        <BoxSwiperHorizontal>
          <Swiper
            slidesPerView='auto'
            slidesOffsetBefore={16}
            spaceBetween={16}
          >
            {!botList?.data || botList?.data?.length == 0 ? (
              <EmptyData />
            ) : (
              botList?.data?.map((item, index) => (
                <SwiperSlide
                  key={index}
                  style={{ height: 'auto', boxSizing: 'border-box' }}
                >
                  <BotCard bot={item} isMyProfile={isMyProfile} isOverview />
                </SwiperSlide>
              ))
            )}
          </Swiper>
        </BoxSwiperHorizontal>
      </Hidden>
      {botList?.meta?.hasNextPage && (
        <Box textAlign='center'>
          <NavigationLink href={`${relativePathUrl}?tab=BOT`}>
            <Button
              sx={{ mt: 1.5, width: isSmDown ? '100%' : '100px' }}
              variant='outlined'
              onClick={() =>
                dispatch(
                  getBotListStart({
                    take: 12,
                    creatorId: myProfile?.id,
                  })
                )
              }
            >
              {t('see_all')}
            </Button>
          </NavigationLink>
        </Box>
      )}
    </Stack>
  );
}
