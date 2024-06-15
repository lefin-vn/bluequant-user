'use client';

import { useMetamaskPage } from '@/hooks/UseMetamaskPage';
import { useModalLayout } from '@/hooks/UseModalLayout';
import { Box } from '@mui/material';
import { Fragment, ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ModalFullLayout } from './ModalLayout';
import { SnackBarMessage } from '@/redux/slices/layout-slice';
import { AppSnackbar } from './snackbar/AppSnackbar';

export function DefaultLayout({
  children,
  background,
}: {
  children: ReactNode;
  background?: string;
}) {
  useMetamaskPage();

  const { visibleModalLayout } = useModalLayout();

  const headerHeight = 80;
  return (
    <Fragment>
      {!visibleModalLayout && (
        <Fragment>
          <Header height={headerHeight} />
          <Box
            component='main'
            sx={{
              background: background || '#f4f4f4',
              paddingTop: `${headerHeight}px`,
            }}
          >
            {children}
          </Box>
          <Footer />
        </Fragment>
      )}
      {visibleModalLayout && <ModalFullLayout />}
      <AppSnackbar />
    </Fragment>
  );
}
