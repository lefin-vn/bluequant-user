import { Box, SxProps, styled } from '@mui/material';

export const BoxSwiperHorizontal = styled(Box)(({ theme }) => ({
  margin: '-15px -16px 0',
  '& .swiper': {
    padding: '15px 0 !important',
  } as SxProps,

  '& .swiper-slide': {
    width: '70% !important',
  },
}));
