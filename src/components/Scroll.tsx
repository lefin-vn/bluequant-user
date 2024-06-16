import { Box, styled } from '@mui/material';

export const AppScroll = styled(Box)(({ theme }) => ({
  '&:hover': {
    overflowY: 'auto',
  },
  '&::-webkit-scrollbar': {
    // display: 'none',
    width: 3,
    height: 3,
  },
  '&::-webkit-scrollbar-track': {
    borderRadius: '10px',
    background: 'transparent',
  },
  '&::-webkit-scrollbar-thumb': {
    borderRadius: '10px',
    background: 'rgba(0,0,0,0.2)',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: 'rgba(0,0,0,0.4)',
  },
  '&::-webkit-scrollbar-thumb:active': {
    background: 'rgba(0,0,0,0.9)',
  },
}));
