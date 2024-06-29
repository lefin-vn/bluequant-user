'use client';

import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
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
