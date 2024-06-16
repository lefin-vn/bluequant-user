'use client';

import { SwiperAlphaCardMobile } from '@/components/swiper/BoxSwiperAlphaCardMobile';
import { CardTopItem } from '@/components/Card';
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

export const BotTemporaryDetailStructure = () => {
  const t = useTranslations('index');
  const { alphaMarketplace } = useAppSelector(getAlphaSlice);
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
          {t('label_total_alphas', { totalAlpha: 8 })}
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
              })
            )
          }
        >
          {t('btn_edit')}
        </Button>
      </Stack>
      <AppGrid
        container
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
        spacing={1}
      >
        {React.Children.toArray(
          alphaMarketplace?.data?.map((item, index) => (
            <AppGrid key={index} xs={12} sm={6}>
              <BotTemporaryAlphaCard alphaPerformance={item} />
            </AppGrid>
          ))
        )}
      </AppGrid>
    </CardTopItem>
  );
};
