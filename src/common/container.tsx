'use client';

import { Box, Container, SxProps, styled } from '@mui/material';

export const AppContainer = styled(Container)(({ theme }) => ({
  [theme.breakpoints.up('sm')]: {
    paddingLeft: 60,
    paddingRight: 60,
  } as SxProps,
}));

export const ChildPaddingContainer = styled(Box)(({ theme }) => ({
  maxWidth: '1110px',
  margin: 'auto',
})) as typeof Box;
