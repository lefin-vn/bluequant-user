import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { Stack } from '@mui/material';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { TypeCardComponent } from './SwiperTypeCard';
import { Pagination } from 'swiper/modules';

export const SwiperManyRow = ({
  numberRow,
  listData,
  type,
  spaceBetween,
}: {
  numberRow: number;
  listData: AlphaDto[] | BotDto[] | undefined;
  spaceBetween: string;
  type: string;
}) => {
  return (
    <Swiper
      slidesPerView='auto'
      spaceBetween={spaceBetween}
      pagination={{
        clickable: true,
        dynamicBullets: true,
      }}
      modules={[Pagination]}
    >
      {React.Children.toArray(
        listData?.map((current, index, array) => {
          if (index % numberRow == 0) {
            return (
              <SwiperSlide
                style={{
                  height: 'auto',
                  paddingBottom: spaceBetween,
                  paddingTop: spaceBetween,
                }}
              >
                <Stack flexDirection='column' gap={spaceBetween} height='100%'>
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
