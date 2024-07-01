'use client';

import { useModalLayout } from '@/hooks/use-modal-layout';
import { Box } from '@mui/material';
import { Fragment, ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import { ModalFullLayout } from './ModalLayout';
import { AppSnackbar } from './snackbar/AppSnackbar';

export function DefaultLayout({
  children,
  background,
}: {
  children: ReactNode;
  background?: string;
}) {
  const { visibleModalLayout, isHideMainContent } = useModalLayout();

  const headerHeight = 80;
  return (
    <Fragment>
      {!isHideMainContent && (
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
