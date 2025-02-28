import { CardWhiteShadow } from '@/components/card/Card';
import { ChildPaddingContainer } from '@/components/card/Container';
import { Box, Grid, Rating, Stack, Typography } from '@mui/material';
import React from 'react';
import { Keyboard, Navigation, Pagination } from 'swiper/modules';
import { SwiperSlide } from 'swiper/react';
import { MainSwiper } from '../home-page/HomeSlider';
import { ContainerDotted } from './Landing.style';

export const LandingFeedback = () => {
  return (
    <ChildPaddingContainer>
      <Grid container spacing={5} mt={20}>
        <Grid
          item
          xs={12}
          sm={3}
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <Typography variant='h4' color={'primary'}>
            What Industry Leaders & Clients Say About Us
          </Typography>
        </Grid>
        <Grid item xs={12} sm={9}>
          <Box
            sx={{
              '& .swiper-button-next:after,.swiper-button-prev:after': {
                fontSize: '26px !important',
              },
            }}
          >
            <MainSwiper
              modules={[Pagination, Keyboard, Navigation]}
              spaceBetween={32}
              slidesPerView={3}
              navigation
              style={{
                padding: '0 32px',
              }}
            >
              {React.Children.toArray(
                [...Array(6)].map(() => (
                  <SwiperSlide>
                    <CardWhiteShadow
                      sx={{
                        border: '1px solid #faaf00',
                      }}
                    >
                      <Stack
                        gap={1}
                        flexDirection={'column'}
                        alignItems={'center'}
                      >
                        <ContainerDotted
                          width={'80px'}
                          height={'80px'}
                        ></ContainerDotted>
                        <Typography variant='h5' textAlign={'center'}>
                          LE HUU DUNG
                        </Typography>
                        <Typography variant='body1' textAlign={'center'}>
                          Here is a sample text used to illustrate the actual
                          content. The main content will be added later to
                          complete it.
                        </Typography>
                        <Rating value={5} readOnly size='large' />
                      </Stack>
                    </CardWhiteShadow>
                  </SwiperSlide>
                ))
              )}
            </MainSwiper>
          </Box>
        </Grid>
      </Grid>
    </ChildPaddingContainer>
  );
};
