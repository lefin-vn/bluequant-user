'use client';

import { AppGrid } from '@/components/Grid';
import { CardTopItem } from '@/components/card/Card';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { Button, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import 'swiper/css';
import { BotTemporaryAlphaCard } from './BotTemporaryAlphaCard';

type Props = {
  bot?: BotDto;
  isCreatedBot?: boolean;
};

export const BotTemporaryDetailStructure = ({ bot, isCreatedBot }: Props) => {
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
          {t('total_alphas_val', { value: bot?.botCompositions?.length })}
        </Typography>
        {isCreatedBot && (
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
            {t('edit')}
          </Button>
        )}
      </Stack>
      <AppGrid
        container
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
        spacing={1}
      >
        {React.Children.toArray(
          bot?.botCompositions?.map((item, index) => (
            <AppGrid key={index} xs={12} sm={6} className='common-hover'>
              <BotTemporaryAlphaCard
                alphaPerformance={item.alpha.alphaPerformance}
                alpha={item.alpha}
                structureVal={item.value}
              />
            </AppGrid>
          ))
        )}
      </AppGrid>
    </CardTopItem>
  );
};
