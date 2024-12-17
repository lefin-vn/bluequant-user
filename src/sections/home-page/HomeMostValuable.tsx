'use client';

import { NavigationLink } from '@/components/NavigationLink';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppToggle, AppToggleData } from '@/components/toggle/AppToggle';
import { BotAlphaValue } from '@/components/toggle/BotAlphaToggle';
import { AlphaSort, AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import {
  HomePageTitle,
  HomepageDescription,
} from '@/sections/home-page/HomeTypography';
import { Button, Hidden, Stack, Theme, useMediaQuery } from '@mui/material';
import { NestedKeyOf, useTranslations } from 'next-intl';
import { useState } from 'react';
import { HomeListTop, IHomeListTop } from './HomeListTop';
import { HomeListTopMobile } from './HomeListTopMobile';

export const AlphaValuableToggleData = (t: any): AppToggleData => ({
  defaultValue: AlphaSort.topPrice,
  ariaLabel: 'valuable toggle',
  options: [
    {
      label: t('price' as NestedKeyOf<IntlMessages['index']>),
      value: AlphaSort.topPrice,
    },
    {
      label: t('fee' as NestedKeyOf<IntlMessages['index']>),
      value: AlphaSort.topGeneratedFee,
    },
  ],
});

export const HomeMostValuable = () => {
  const t = useTranslations('index');
  const [alphaSortToggle, setAlphaSortToggle] = useState<AlphaSort>(
    AlphaSort.topPrice
  );

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const homeListTopComponentProps: IHomeListTop = {
    type: BotAlphaValue.Alpha,
    paramsSearchAlpha: {
      page: 0,
      take: 8,
      orderBy: alphaSortToggle,
      sortBy: Sort.DESC,
      status: AlphaStatus.APPROVE,
    },
  };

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
            setAlphaSortToggle={setAlphaSortToggle}
          /> */}
          <AppToggle
            onChange={setAlphaSortToggle}
            width={isSmDown ? 181 : 297}
            data={AlphaValuableToggleData(t)}
          />
          <Stack sx={{ flex: 1 }} spacing={2} justifyContent='flex-end'>
            <NavigationLink
              href={`/alpha-marketplaces?sortBy=${alphaSortToggle}`}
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
