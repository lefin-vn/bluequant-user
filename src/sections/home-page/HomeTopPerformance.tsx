'use client';

import { NavigationLink } from '@/components/NavigationLink';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppToggle } from '@/components/toggle/AppToggle';
import {
  BotAlphaToggleData,
  BotAlphaValue,
} from '@/components/toggle/BotAlphaToggle';
import { RangeTimeToggle } from '@/components/toggle/RangeTimeToggle';
import { AlphaSort, AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { BotSort, BotStatus } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { ITime } from '@/dto/storage-dto/storage.enum';
import {
  HomePageTitle,
  HomepageDescription,
} from '@/sections/home-page/HomeTypography';
import { Button, Hidden, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeListTop, IHomeListTop } from './HomeListTop';
import { HomeListTopMobile } from './HomeListTopMobile';

export const HomeTopStatistic = () => {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<ITime>(ITime.ONE_MONTH);

  const [botAlphaToggleState, setBotAlphaToggleState] = useState<BotAlphaValue>(
    BotAlphaValue.Bot
  );
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const stateStatistic =
    orderBy === ITime.ONE_MONTH
      ? botAlphaToggleState === 'bot'
        ? BotSort.topReturnMonth
        : AlphaSort.topReturnMonth
      : botAlphaToggleState === 'bot'
        ? BotSort.topReturnSinceDOB
        : AlphaSort.topReturnSinceDOB;

  const homeListTopComponentProps: IHomeListTop = {
    type: botAlphaToggleState,
    paramsSearchAlpha: {
      page: 0,
      take: 8,
      orderBy:
        orderBy === ITime.ONE_MONTH
          ? AlphaSort.topReturnMonth
          : AlphaSort.topReturnSinceDOB,
      sortBy: Sort.DESC,
      status: AlphaStatus.APPROVE,
    },
    paramsSearchBot: {
      page: 0,
      take: 8,
      orderBy:
        orderBy === ITime.ONE_MONTH
          ? BotSort.topReturnMonth
          : BotSort.topReturnSinceDOB,
      sortBy: Sort.DESC,
      status: BotStatus.REGULAR,
      isApproved: true,
    },
  };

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
            onChange={setBotAlphaToggleState}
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
              href={`/${botAlphaToggleState}-${botAlphaToggleState === 'bot' ? 'list' : 'marketplace'}?sortBy=${stateStatistic}`}
            >
              <Button sx={{ width: 82 }} variant='outlined'>
                {t('see_all')}
              </Button>
            </NavigationLink>
          </Stack>
        </Stack>
        <Hidden smDown>
          <HomeListTop {...homeListTopComponentProps} />
        </Hidden>
        <Hidden smUp>
          <HomeListTopMobile {...homeListTopComponentProps} />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
