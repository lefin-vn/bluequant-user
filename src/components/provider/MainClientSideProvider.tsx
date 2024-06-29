'use client';

import { useMetamaskPage } from '@/hooks/metamask/use-metamask-page';
import { useFetchMyProfile } from '@/hooks/fetch/use-fetch-my-profile';

export const MainClientSideProvider = ({ children }) => {
  useMetamaskPage();
  useFetchMyProfile();
  return children;
};
