import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { Stack } from '@mui/material';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { TypeCardComponent } from './SwiperTypeCard';

export enum listDataProps {
  Alpha = 'Alpha',
  Bot = 'Bot',
}

export const SwiperManyRow = ({
  numberRow,
  listData,
  type,
  spaceBetween,
}: {
  numberRow: number;
  listData: AlphaPerformanceDto[] | BotPStatisticDto[] | undefined;
  spaceBetween: string;
  type: string;
}) => {
  return (
    <Swiper slidesPerView='auto' spaceBetween={spaceBetween}>
      {React.Children.toArray(
        listData?.map((current, index, array) => {
          if (index % numberRow == 0) {
            return (
              <SwiperSlide>
                <Stack flexDirection='column' gap={spaceBetween}>
                  {React.Children.toArray(
                    Array.from({ length: numberRow }).map((_, i) => {
                      const currentIndex = index + i;
                      if (currentIndex >= 0 && currentIndex < array.length) {
                        return (
                          <React.Fragment>
                            <TypeCardComponent
                              type={type}
                              listData={listData}
                              currentIndex={currentIndex}
                            />
                          </React.Fragment>
                        );
                      } else {
                        return <></>;
                      }
                    })
                  )}
                </Stack>
              </SwiperSlide>
            );
          } else {
            return <></>;
          }
        })
      )}
    </Swiper>
  );
};
