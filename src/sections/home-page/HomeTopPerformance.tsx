'use client';

import { NavigationLink } from '@/components/NavigationLink';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotAlphaToggleData } from '@/components/toggle/BotAlphaToggle';
import { RangeTimeToggle } from '@/components/toggle/RangeTimeToggle';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import {
  HomePageTitle,
  HomepageDescription,
} from '@/sections/home-page/HomeTypography';
import {
  Box,
  Button,
  Hidden,
  Stack,
  Theme,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeListBot } from './HomeLisBot';
import { HomeListAlpha } from './HomeListAlpha';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { HomeListTopMobile } from './HomeListTopMobile';

export const HomeTopStatistic = () => {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<ITime>(ITime.ONE_MONTH);

  const [stateToggle, setStateToggle] = useState<string>('bot');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const stateStatistic =
    stateToggle === 'bot'
      ? GetBotPStatisticsSort.topReturns
      : GetAlphaPStatisticsSort.topReturns;
  const convertOrderBy =
    orderBy === ITime.ONE_MONTH
      ? `${stateToggle}Statistic.rOneMonth`
      : `${stateToggle}Statistic.rSinceDOB`;

  return (
    <AppContainer sx={{ pt: isSmDown ? 5 : 10 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_performance')}</HomePageTitle>
        <HomepageDescription>{t('top_by_returns')}</HomepageDescription>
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
            <Hidden smDown>
              <RangeTimeToggle
                value={orderBy}
                onChange={setOrderBy}
                lastMonth
                sinceDob
                totalSelect={2}
                width={297}
              />
            </Hidden>
            <NavigationLink
              href={`/${stateToggle}-marketplaces?sortBy=${stateStatistic}`}
            >
              <Button sx={{ width: 82 }} variant='outlined'>
                {t('see_all')}
              </Button>
            </NavigationLink>
          </Stack>
        </Stack>
        <Hidden smUp>
          <Box mb={1.5}>
            <RangeTimeToggle
              value={orderBy}
              onChange={setOrderBy}
              lastMonth
              sinceDob
              totalSelect={2}
            />
          </Box>
        </Hidden>
        <Hidden smDown>
          {stateToggle === 'alpha' && (
            <HomeListAlpha orderBy={convertOrderBy} />
          )}
          {stateToggle === 'bot' && <HomeListBot orderBy={convertOrderBy} />}
        </Hidden>
        <Hidden smUp>
          <HomeListTopMobile type={stateToggle} orderBy={convertOrderBy} />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
