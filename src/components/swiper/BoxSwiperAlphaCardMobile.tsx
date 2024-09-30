'use client';

import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { AlphaCard } from '../card/AlphaCard';
import { BoxSwiperHorizontal } from './BoxSwiper';
import { EmptyData } from '../EmptyData';

export const SwiperAlphaCardMobile = ({
  alphas,
  pt = 0,
}: {
  alphas: AlphaDto[];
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
        {!alphas || alphas.length === 0 ? (
          <EmptyData />
        ) : (
          React.Children.toArray(
            alphas?.map((item, index) => (
              <SwiperSlide>
                <AlphaCard alphaStatistic={item?.alphaStatistic} alpha={item} />
              </SwiperSlide>
            ))
          )
        )}
      </Swiper>
    </BoxSwiperHorizontal>
  );
};
