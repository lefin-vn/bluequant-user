'use client';

import { useFetchAlphaList } from '@/hooks/UseFetchAlphaList';
import { useFetchBotList } from '@/hooks/UseFetchBotList';
import { DefaultLayout } from '../layout/DefaultLayout';
import { HomeBanner } from './HomeBanner';
import { HomeTopAuthor } from './HomeTopAuthor';

export const HomePageComponent = () => {
  useFetchAlphaList({ take: 8 });
  useFetchBotList({ take: 8 });

  return (
    <DefaultLayout background='#ffffff'>
      <HomeBanner />
      <HomeTopAuthor />
      {/* <HomeTopPerformance />
      <HomeTopAum />
      <HomeMostValuable /> */}
    </DefaultLayout>
  );
};
