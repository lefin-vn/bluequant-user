'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Hidden, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import 'swiper/css';

export function AlphaDetailCorrelation() {
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const t = useTranslations('index');

  return (
    <Fragment>
      <Typography variant='h5' sx={{ mt: 2 }}>
        {t('top_correlated')}
      </Typography>
      <Hidden smDown>
        <Box pt={3}>
          <CardAlphaGridShare
            alphas={alphaMarketplace.data as any}
            columnSpacing={2.5}
            rowSpacing={3}
            itemProps={{ xs: 3 }}
          />
        </Box>
      </Hidden>
      <Hidden smUp>
        <Box sx={{ '& .swiper-slide': { width: '75% !important' } }}>
          <SwiperAlphaCardMobile alphas={alphaMarketplace.data as any} pt={3} />
        </Box>
      </Hidden>
    </Fragment>
  );
}
