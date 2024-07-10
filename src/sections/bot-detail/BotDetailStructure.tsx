'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { CardTopItem } from '@/components/card/Card';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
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
          {t('total_alphas_val', { value: 8 })}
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
