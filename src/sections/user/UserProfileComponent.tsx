'use client';

import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { useEffect } from 'react';
import { UserComponent } from './UserComponent';

export const UserProfileComponent = () => {
  const { myProfile, loadingGetMyProfile } = useAppSelector(getUserSlice);

  return (
    <UserComponent
      isMyProfile
      userInfo={myProfile}
      // loadingGetUserProfile={loadingGetMyProfile}
    />
  );
};
