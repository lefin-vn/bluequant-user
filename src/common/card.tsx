import { Box, styled } from '@mui/material';

export const CardWhiteShadow = styled(Box)(({ theme }) => ({
  background: '#ffffff',
  padding: 16,
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
}));

export const CardDarkGrey = styled(Box)(({ theme }) => ({
  background: '#EFEFEF',
  padding: 4,
}));

export const CardTopItem = styled(Box)(({ theme }) => ({
  background: '#FCFCFC',
  padding: 16,
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
}));
