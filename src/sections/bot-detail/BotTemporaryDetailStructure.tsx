'use client';

import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { CardTopItem } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { Button, Hidden, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import 'swiper/css';
import { BotTemporaryAlphaCard } from './BotTemporaryAlphaCard';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { BotDto, BotPStatisticDto } from '@/dto/bot-dto/bot-dto';

export const BotTemporaryDetailStructure = ({ bot }: { bot?: BotDto }) => {
  const t = useTranslations('index');
  const dispatch = useAppDispatch();

  return (
    <CardTopItem
      sx={(theme) => ({
        [theme.breakpoints.down('sm')]: {
          padding: '16px 0 0 0',
          pt: 2,
          background: 'transparent',
          boxShadow: 'none',
        },
      })}
    >
      <Stack justifyContent='space-between' alignItems='center'>
        <Typography variant={'body2' as any}>
          {t('total_alphas_val', { value: 8 })}
        </Typography>
        <Button
          startIcon={<BlackEditIconSvg />}
          variant='outlined'
          sx={{
            px: 2,
            py: 1.5,
            color: '#000000 ',
            background: '#FFFFFF',
            '&:hover': {
              background: '#FFFFFF',
            },
          }}
          onClick={() =>
            dispatch(
              setModalFullLayout({
                visible: true,
                modalLayout: ModalLayout.UPDATE_BOT,
                botUpdate: bot,
              })
            )
          }
        >
          {t('edit')}
        </Button>
      </Stack>
      <AppGrid
        container
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
        spacing={1}
      >
        {React.Children.toArray(
          bot?.botAlphas?.map((item, index) => (
            <AppGrid key={index} xs={12} sm={6}>
              <BotTemporaryAlphaCard alphaPerformance={item} />
            </AppGrid>
          ))
        )}
      </AppGrid>
    </CardTopItem>
  );
};
