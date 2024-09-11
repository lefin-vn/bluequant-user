import React from 'react';
import { Box, SxProps, styled } from '@mui/material';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export const MainSlider = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  width: 'calc(100% - 120px)',
  maxWidth: '1110px',
  transform: 'translate(0%, 50%)',
  '& .swiper-pagination-bullet-active': {
    width: '40px !important',
    borderRadius: '5px !important',
  },
  '& .swiper-pagination': {
    textAlign: 'right !important',
    right: '30px !important',
    left: 'auto !important',
  },
  [theme.breakpoints.down('sm')]: {
    width: 'calc(100% - 32px)',
    '& .swiper-pagination-bullet-active': {
      width: '30px !important',
      borderRadius: '5px !important',
    },
    '& .swiper-pagination': {
      right: '15px !important',
    },
  } as SxProps,
})) as typeof Box;

export const ImageSlider = styled('img')(({ theme }) => ({
  width: '100%',
  objectFit: 'cover',
  [theme.breakpoints.down('sm')]: {} as SxProps,
})) as typeof ImageSlider;

export const MainSwiper = styled(Swiper)(({ theme }) => ({
  borderRadius: '10px',

  [theme.breakpoints.down('sm')]: {} as SxProps,
})) as typeof Swiper;

export function HomeSlider() {
  const listSlider = [
    {
      id: 1,
      src: '/images/newSlider.jpeg',
    },
    {
      id: 2,
      src: '/images/newSlider.jpeg',
    },
    {
      id: 3,
      src: '/images/newSlider.jpeg',
    },
  ];

  return (
    <MainSlider>
      <MainSwiper
        modules={[Pagination, Keyboard]}
        pagination={{ clickable: true }}
        spaceBetween={2}
      >
        {listSlider.map((item, index) => {
          return (
            <SwiperSlide
              key={index}
              style={{
                width: '100% !important',
              }}
            >
              <ImageSlider src={item.src} alt={`slider${item.id}`} />
            </SwiperSlide>
          );
        })}
      </MainSwiper>
    </MainSlider>
  );
}
