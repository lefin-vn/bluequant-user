'use client';

import { AppGrid } from '@/components/Grid';
import { getBotPStatsStart, getBotSlice } from '@/redux/slices/bot-slice';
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

import { BoxSwiperHorizontal } from '@/components/swiper/BoxSwiper';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useDispatch } from 'react-redux';
import 'swiper/css';

export function UserOverviewTopBot({ isAuthorPage }) {
  const { botPStatsList } = useAppSelector(getBotSlice);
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
          {botPStatsList?.data?.map((item, index) => (
            <AppGrid key={index} xs={6}>
              <BotCard
                bot={item}
                haveCopied={
                  !isAuthorPage &&
                  item?.botUserStatistics?.some(
                    (value) => value.userId === myProfile?.id
                  )
                }
                isOverview
              />
            </AppGrid>
          ))}
        </AppGrid>
      </Hidden>
      <Hidden smUp>
        <BoxSwiperHorizontal>
          <Swiper
            slidesPerView='auto'
            autoHeight
            slidesOffsetBefore={16}
            spaceBetween={16}
          >
            {botPStatsList?.data?.map((item, index) => (
              <SwiperSlide key={index}>
                <BotCard
                  bot={item}
                  haveCopied={
                    !isAuthorPage &&
                    item?.botUserStatistics?.some(
                      (value) => value.userId === myProfile?.id
                    )
                  }
                  isOverview
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </BoxSwiperHorizontal>
      </Hidden>
      {botPStatsList?.meta?.hasNextPage && (
        <Box textAlign='center'>
          <Button
            sx={{ mt: 1.5, width: isSmDown ? '100%' : '100px' }}
            variant='outlined'
            onClick={() =>
              dispatch(
                getBotPStatsStart({
                  take: 1000,
                  creatorId: myProfile?.id,
                })
              )
            }
          >
            {t('see_all')}
          </Button>
        </Box>
      )}
    </Stack>
  );
}
