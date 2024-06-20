'use client';

import { useMetamaskPage } from '@/hooks/UseMetamaskPage';
import { useFetchMyProfile } from '@/hooks/useFetchMyProfile';

export const MainClientSideProvider = ({ children }) => {
  useMetamaskPage();
  useFetchMyProfile();
  return children;
};
