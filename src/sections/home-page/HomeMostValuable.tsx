'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { NavigationLink } from '@/components/NavigationLink';
import { listDataProps } from '@/components/swiper/SwiperManyRow';
import { AppToggle } from '@/components/toggle/AppToggle';
import { ValuableToggleData } from '@/components/toggle/ValuableToggle';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import {
  HomePageTitle,
  HomepageDescription,
} from '@/sections/home-page/HomeTypography';
import { Button, Hidden, Stack, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeListAlpha } from './HomeListAlpha';
import { HomeListTopMobile } from './HomeListTopMobile';

export const HomeMostValuable = () => {
  const t = useTranslations('index');
  const [stateToggle, setStateToggle] = useState<string>(
    GetAlphaPStatisticsSort.topPrice
  );

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <AppContainer sx={{ py: isSmDown ? 5 : 10 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_valuable')}</HomePageTitle>
        <HomepageDescription>{t('top_by_price_earnings')}</HomepageDescription>
        <Stack
          mt={3}
          mb={{ xs: 1.5, sm: 3 }}
          justifyContent='space-between'
          gap={isSmDown ? 2 : 0}
        >
          {/* <ValuableToggle
            width={isSmDown ? 181 : 297}
            setStateToggle={setStateToggle}
          /> */}
          <AppToggle
            onChange={setStateToggle}
            width={isSmDown ? 181 : 297}
            data={ValuableToggleData(t)}
          />
          <Stack sx={{ flex: 1 }} spacing={2} justifyContent='flex-end'>
            <NavigationLink href={`/alpha-marketplaces?sortBy=${stateToggle}`}>
              <Button sx={{ width: 82 }} variant='outlined'>
                {t('see_all')}
              </Button>
            </NavigationLink>
          </Stack>
        </Stack>
        <Hidden smDown>
          <HomeListAlpha orderBy={stateToggle as GetAlphaPStatisticsSort} />
        </Hidden>
        <Hidden smUp>
          <HomeListTopMobile type={listDataProps.Alpha} orderBy={stateToggle} />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
