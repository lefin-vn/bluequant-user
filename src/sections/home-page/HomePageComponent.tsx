'use client';

import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { DefaultLayout } from '../layout/DefaultLayout';
import { HomeBanner } from './HomeBanner';
import { HomeTopAuthor } from './HomeTopAuthor';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useEffect } from 'react';

export const HomePageComponent = () => {
  useFetchAlphaList({ take: 8 });
  useFetchBotList({ take: 8 });

  const { myProfile } = useAppSelector(getUserSlice);
  useEffect(() => {
    if (myProfile && myProfile.id) {
      localStorage.setItem('userId', myProfile.id.toString());
    }
  }, [myProfile]);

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
