'use client';

import { useFetchAlphaList } from '@/hooks/UseFetchAlphaList';
import { useFetchBotList } from '@/hooks/UseFetchBotList';
import { DefaultLayout } from '../layout/DefaultLayout';
import { HomeMostValuable } from './HomeMostValuable';
import { HomeTopAum } from './HomeTopAum';
import { HomeTopAuthor } from './HomeTopAuthor';
import { HomeTopPerformance } from './HomeTopPerformance';
import { HomeBanner } from './HomeBanner';

export const HomePageComponent = () => {
  useFetchAlphaList({ take: 8 });
  useFetchBotList({ take: 8 });

  return (
    <DefaultLayout background='#ffffff'>
      <HomeBanner />
      <HomeTopAuthor />
      <HomeTopPerformance />
      <HomeTopAum />
      <HomeMostValuable />
    </DefaultLayout>
  );
};
