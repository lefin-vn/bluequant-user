'use client';

import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { CardTopItem } from '@/components/Card';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { Box, Button, Hidden, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import 'swiper/css';

// REFACTOR DON'T NEED SM MOBILE
export const BotDetailStructure = () => {
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
  const t = useTranslations('index');

  return (
    <CardTopItem
      sx={(theme) => ({
        [theme.breakpoints.down('sm')]: {
          padding: 0,
          background: 'transparent',
          boxShadow: 'none',
        },
      })}
    >
      <Stack
        justifyContent='space-between'
        alignItems='center'
        sx={(theme) => ({ [theme.breakpoints.down('sm')]: { mt: 2 } })}
      >
        <Typography variant={'body2' as any}>
          {t('label_total_alphas', { totalAlpha: 8 })}
        </Typography>
      </Stack>
      <Box
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
      >
        <CardAlphaGridShare
          itemProps={{ xs: 12, sm: 6 }}
          alphas={alphaMarketplace?.data}
          spacing={2}
        />
      </Box>
    </CardTopItem>
  );
};
