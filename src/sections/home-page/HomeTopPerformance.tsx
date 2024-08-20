'use client';

import { AppGrid } from '@/components/Grid';
import { NavigationLink } from '@/components/NavigationLink';
import { AlphaCard } from '@/components/card/AlphaCard';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotAlphaToggleData } from '@/components/toggle/BotAlphaToggle';
import { RangeTimeToggle } from '@/components/toggle/RangeTimeToggle';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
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
import React, { useState } from 'react';

export const HomeTopPerformance = () => {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<string>('botAum');
  const [sortBy, setSortBy] = useState<Sort>(Sort.DESC);

  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const [stateToggle, setStateToggle] = useState<string | null>('bot');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <AppContainer sx={{ pt: 10 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_performance')}</HomePageTitle>
        <HomepageDescription>{t('top_by_returns')}</HomepageDescription>
        <Stack mt={3} mb={{ xs: 1.5, sm: 3 }} justifyContent='space-between'>
          <AppToggle
            width={isSmDown ? 181 : 297}
            data={BotAlphaToggleData(t)}
            onChange={setStateToggle}
          />
          <Stack sx={{ flex: 1 }} spacing={2} justifyContent='flex-end'>
            <Hidden smDown>
              <RangeTimeToggle lastMonth sinceDob totalSelect={2} width={297} />
            </Hidden>
            <NavigationLink
              href={`/${stateToggle}?sortBy=${GetBotPStatisticsSort.topReturns}`}
            >
              <Button sx={{ width: 82 }} variant='outlined'>
                {t('see_all')}
              </Button>
            </NavigationLink>
          </Stack>
        </Stack>
        <Hidden smUp>
          <Box mb={3}>
            <RangeTimeToggle lastMonth sinceDob totalSelect={2} />
          </Box>
        </Hidden>
        <Hidden smDown>
          <AppGrid container spacing={2.5}>
            {React.Children.toArray(
              alphaMarketplace?.data?.map((item, index) => (
                <AppGrid xs={3} className='common-hover'>
                  <AlphaCard
                    alphaPerformance={(item as AlphaDto)?.alphaPerformance}
                    haveOwned={index % 3 === 0}
                    alpha={item}
                  />
                </AppGrid>
              ))
            )}
          </AppGrid>
        </Hidden>
        <Hidden smUp>
          <SwiperAlphaCardMobile alphas={alphaMarketplace?.data} />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
