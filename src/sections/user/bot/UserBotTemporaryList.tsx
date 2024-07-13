import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyCard } from '@/components/card/EmptyCard';
import { TemporaryBotCard } from '@/components/card/TemporaryBotCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

export function UserBotTemporaryList() {
  const { botPStatsList } = useAppSelector(getBotSlice);
  const t = useTranslations('index');
  const dispatch = useAppDispatch();
  const temporaryBotPStatsList = botPStatsList?.data?.slice(0, 3);
  return (
    <CardWhiteShadow
      sx={(theme) => ({
        background: 'none',
        boxShadow: 'none',
        padding: 0,
        [theme.breakpoints.up('sm')]: {
          background: '#FFFFFF',
          padding: '16px',
          borderRadius: '12px',
          boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
        },
      })}
    >
      <Typography variant={'body2' as any}>
        {t('total_alphas_val', { value: 3 })}
      </Typography>
      {temporaryBotPStatsList && temporaryBotPStatsList?.length > 0 ? (
        <AppGrid container spacing={2.5} sx={{ pt: 1.5 }}>
          {React.Children.toArray(
            temporaryBotPStatsList?.map((item, index) => (
              <AppGrid xs={12} sm={3}>
                <TemporaryBotCard botPStatistic={item} />
              </AppGrid>
            ))
          )}
          <AppGrid xs={12} sm={3}>
            <EmptyCard
              onClick={() =>
                dispatch(
                  setModalFullLayout({
                    visible: true,
                    modalLayout: ModalLayout.CREATE_BOT,
                  })
                )
              }
            />
          </AppGrid>
        </AppGrid>
      ) : (
        <Stack flexDirection={'column'}>
          <EmptyData />
          <EmptyCard
            onClick={() =>
              dispatch(
                setModalFullLayout({
                  visible: true,
                  modalLayout: ModalLayout.CREATE_BOT,
                })
              )
            }
          />
        </Stack>
      )}
    </CardWhiteShadow>
  );
}
