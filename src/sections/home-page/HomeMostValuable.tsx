'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { NavigationLink } from '@/components/NavigationLink';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { AppToggle } from '@/components/toggle/AppToggle';
import { RangeTimeToggle } from '@/components/toggle/RangeTimeToggle';
import { ValuableToggleData } from '@/components/toggle/ValuableToggle';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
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

export const HomeMostValuable = () => {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<string>('botAum');
  const [sortBy, setSortBy] = useState<Sort>(Sort.DESC);
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const [stateToggle, setStateToggle] = useState<string | null>(
    GetAlphaPStatisticsSort.topPrice
  );

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <AppContainer sx={{ py: 10 }} maxWidth='xl'>
      <ChildPaddingContainer>
        <HomePageTitle>{t('top_valuable')}</HomePageTitle>
        <HomepageDescription>{t('top_by_price_earnings')}</HomepageDescription>
        <Stack mt={3} mb={{ xs: 1.5, sm: 3 }} justifyContent='space-between'>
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
            <Hidden smDown>
              <RangeTimeToggle lastMonth sinceDob totalSelect={2} width={297} />
            </Hidden>
            <NavigationLink href={`/alpha-marketplaces?sortBy=${stateToggle}`}>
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
          <CardAlphaGridShare
            alphas={alphaMarketplace?.data}
            spacing={2.5}
            itemProps={{ xs: 3 }}
          />
        </Hidden>
        <Hidden smUp>
          <SwiperAlphaCardMobile alphas={alphaMarketplace?.data} />
        </Hidden>
      </ChildPaddingContainer>
    </AppContainer>
  );
};
