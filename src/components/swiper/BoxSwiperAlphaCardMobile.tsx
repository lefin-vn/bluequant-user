'use client';

import { AlphaDto, AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { AlphaCard } from '../card/AlphaCard';
import { BoxSwiperHorizontal } from './BoxSwiper';

export const SwiperAlphaCardMobile = ({
  alphas,
  pt = 0,
}: {
  alphas: AlphaPerformanceDto[];
  pt?: number;
}) => {
  return (
    <BoxSwiperHorizontal
      sx={{
        pt,
        '& .alpha-card': {
          minHeight: 220,
        },
      }}
    >
      <Swiper
        slidesPerView='auto'
        autoHeight
        slidesOffsetBefore={16}
        spaceBetween={16}
      >
        {React.Children.toArray(
          alphas?.map((item, index) => (
            <SwiperSlide>
              <AlphaCard
                alphaPerformance={item}
                haveOwned={index % 3 === 0}
                alpha={item?.alpha as AlphaDto}
              />
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </BoxSwiperHorizontal>
  );
};
