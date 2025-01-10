'use client';

import { IThemeCustom } from '@/sections/theme/theme';
import { Box, Breadcrumbs, styled } from '@mui/material';
import { AppContainer, ChildPaddingContainer } from './card/Container';
import { NavigationLink } from './NavigationLink';

const BreadCrumbsApp = styled(Box)(({ theme }) => ({
  background: '#ffffff',
  zIndex: 9,
  position: 'fixed',
  width: '100%',
}));

export const BreadCrumbsNavLink = styled(NavigationLink)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
  display: 'flex',
  alignItems: 'center',
}));

export const AppBreadCrumbsNav = ({ children }) => {
  return (
    <BreadCrumbsApp sx={{ display: 'none' }}>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Breadcrumbs
            sx={{ height: 40, display: 'flex', alignItems: 'center' }}
            aria-label='breadcrumb'
          >
            {children}
          </Breadcrumbs>
        </ChildPaddingContainer>
      </AppContainer>
    </BreadCrumbsApp>
  );
};
