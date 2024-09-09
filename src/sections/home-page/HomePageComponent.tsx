'use client';

import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { useEffect } from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import { HomeBanner } from './HomeBanner';
import { HomeMostValuable } from './HomeMostValuable';
import { HomeTopAum } from './HomeTopAum';
import { HomeTopAuthor } from './HomeTopAuthor';
import { HomeTopStatistic } from './HomeTopPerformance';

export const HomePageComponent = () => {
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
      <HomeTopStatistic />
      <HomeTopAum />
      <HomeMostValuable />
    </DefaultLayout>
  );
};
