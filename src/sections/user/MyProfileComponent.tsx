'use client';

import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { UserComponent } from './UserComponent';

export const MyProfileComponent = () => {
  const { myProfile, loadingGetMyProfile } = useAppSelector(getUserSlice);

  return (
    <UserComponent
      isMyProfile
      userInfo={myProfile}
      loadingGetUserProfile={loadingGetMyProfile}
    />
  );
};
