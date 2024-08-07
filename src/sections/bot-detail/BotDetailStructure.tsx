'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { CardTopItem } from '@/components/card/Card';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import 'swiper/css';

type IBotDetailStructure = {
  bot?: BotDto;
};
// REFACTOR DON'T NEED SM MOBILE
export const BotDetailStructure = ({ bot }: IBotDetailStructure) => {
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
          {t('total_alphas_val', { value: bot?.botCompositions?.length })}
        </Typography>
      </Stack>
      <Box
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
      >
        <CardAlphaGridShare
          itemProps={{ xs: 12, sm: 6 }}
          alphas={
            (bot?.botCompositions?.map((i) => i?.alpha) || []) as AlphaDto[]
          }
          spacing={2}
        />
      </Box>
    </CardTopItem>
  );
};
