'use client';

import { useMetamaskPage } from '@/hooks/UseMetamaskPage';

export const MainClientSideProvider = ({ children }) => {
  useMetamaskPage();
  return children;
};
