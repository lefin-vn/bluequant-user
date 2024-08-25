'use client';

import { ServerSideContext } from '@/context/ServerSideContext';
import { useContext } from 'react';
import { UserComponent } from './UserComponent';

export const UserProfileComponent = () => {
  const { user } = useContext(ServerSideContext);

  return <UserComponent userInfo={user} isMyProfile={false} />;
};
