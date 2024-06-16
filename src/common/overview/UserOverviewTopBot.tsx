'use client';

import { AppGrid } from '@/components/Grid';
import { NavigationLink } from '@/components/NavigationLink';
import { BotCard } from '@/sections/bot-list/BotCard';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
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

import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import 'swiper/css';
import { AuthorPageTabName } from '@/interface/author-interface/author-tab-interface';
import { BoxSwiperHorizontal } from '@/components/swiper/BoxSwiper';

export function UserOverviewTopBot({ isAuthorPage }) {
  const { botPStatsList } = useAppSelector(getBotSlice);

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
      <Typography variant={'title1Semi' as any}>
        {t('label_top_bot')}
      </Typography>
      <Hidden smDown>
        <AppGrid container spacing={2} minWidth={600}>
          {botPStatsList?.data?.map((item, index) => (
            <AppGrid key={index} xs={6}>
              <BotCard botPStatistic={item} haveOwned={index % 3 === 0} />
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
                <BotCard botPStatistic={item} haveOwned={index % 3 === 0} />
              </SwiperSlide>
            ))}
          </Swiper>
        </BoxSwiperHorizontal>
      </Hidden>
      <Box textAlign='center'>
        <NavigationLink
          href={
            isAuthorPage
              ? `/author/example?tab=${AuthorPageTabName.CREATED_BOT}`
              : `/user?tab=${IUserPageTab.BOT}`
          }
        >
          <Button
            sx={{ mt: 1.5, width: isSmDown ? '100%' : '100px' }}
            variant='outlined'
          >
            {t('btn_see_all')}
          </Button>
        </NavigationLink>
      </Box>
    </Stack>
  );
}
