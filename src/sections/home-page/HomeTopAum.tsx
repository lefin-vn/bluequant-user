'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { NavigationLink } from '@/components/NavigationLink';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotAlphaToggleData } from '@/components/toggle/BotAlphaToggle';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import {
  HomePageTitle,
  HomepageDescription,
} from '@/sections/home-page/HomeTypography';
import { Button, Hidden, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeListBot } from './HomeLisBot';
import { HomeListAlpha } from './HomeListAlpha';
import { HomeListTopMobile } from './HomeListTopMobile';

export const HomeTopAum = () => {
  const t = useTranslations('index');

  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const [stateToggle, setStateToggle] = useState<string>('bot');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const stateStatistic =
    stateToggle === 'bot'
      ? GetBotPStatisticsSort.topAum
      : GetAlphaPStatisticsSort.topAum;
  return (
    <AppContainer sx={{ pt: isSmDown ? 5 : 10 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_popular')}</HomePageTitle>
        <HomepageDescription>{t('top_by_aum')}</HomepageDescription>
        <Stack
          mt={3}
          mb={{ xs: 1.5, sm: 3 }}
          justifyContent='space-between'
          gap={isSmDown ? 2 : 0}
        >
          <AppToggle
            width={isSmDown ? 181 : 297}
            data={BotAlphaToggleData(t)}
            onChange={setStateToggle}
          />
          <Stack sx={{ flex: 1 }} spacing={2} justifyContent='flex-end'>
            <NavigationLink
              href={`/${stateToggle}-marketplaces?sortBy=${stateStatistic}`}
            >
              <Button sx={{ width: 82 }} variant='outlined'>
                {t('see_all')}
              </Button>
            </NavigationLink>
          </Stack>
        </Stack>
        <Hidden smDown>
          {stateToggle === 'alpha' && (
            <HomeListAlpha orderBy={GetAlphaPStatisticsSort.topAum} />
          )}
          {stateToggle === 'bot' && (
            <HomeListBot orderBy={GetBotPStatisticsSort.topAum} />
          )}
        </Hidden>
        <Hidden smUp>
          <HomeListTopMobile
            type={stateToggle}
            orderBy={`${stateToggle}Statistic.currentAum`}
          />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
