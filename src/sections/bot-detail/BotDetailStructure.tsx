'use client';

import { AppBackdrop } from '@/components/AppBackdrop';
import { AppGrid } from '@/components/Grid';
import { CardTopItem } from '@/components/card/Card';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { botRequest } from '@/request/bot.request';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useEffect } from 'react';
import 'swiper/css';
import useSWR from 'swr';
import { BotTemporaryAlphaCard } from './BotTemporaryAlphaCard';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useIntlRouter } from '@/navigation';
import { useCheckBotIsWaitComposition } from '@/hooks/fetch/use-check-bot-wait-composition';

type IBotDetailStructure = {
  bot?: BotDto;
  isCreatedBot?: boolean;
  isBotTemporary: boolean;
};
// REFACTOR DON'T NEED SM MOBILE
export const BotDetailStructure = ({ bot }: IBotDetailStructure) => {
  const { myProfile } = useAppSelector(getUserSlice);
  const router = useIntlRouter();
  const {
    data: compositions,
    error,
    isLoading,
  } = useSWR(
    myProfile?.id == bot?.creatorId ? 'fetchBotComposition' : null,
    () => botRequest.getBotComposition(bot?.id as number)
  );
  const { isBotWaitingComposition } = useCheckBotIsWaitComposition({
    botId: bot?.id,
  });
  const t = useTranslations('index');
  useEffect(() => {
    if (myProfile?.id && myProfile.id !== bot?.creatorId) {
      router.push(`/bot/${bot?.id}`);
    }
  }, [myProfile, bot?.creatorId]);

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
      <AppBackdrop isLoading={isLoading} />
      <Stack
        justifyContent='space-between'
        alignItems='center'
        sx={(theme) => ({ [theme.breakpoints.down('sm')]: { mt: 2 } })}
      >
        <Typography variant={'body2' as any}>
          {t('total_alphas_val', { value: compositions?.length })}
        </Typography>
      </Stack>
      <Box
        sx={(theme) => ({ pt: 3, [theme.breakpoints.down('sm')]: { pt: 1.5 } })}
      >
        <AppGrid
          container
          sx={(theme) => ({
            pt: 3,
            [theme.breakpoints.down('sm')]: { pt: 1.5 },
          })}
          spacing={1}
        >
          {React.Children.toArray(
            compositions?.map((item, index) => (
              <AppGrid key={index} xs={12} sm={6}>
                <BotTemporaryAlphaCard
                  alphaStatistic={item.alpha.alphaStatistic}
                  alpha={item.alpha}
                  structureVal={item.value}
                  isShowCompositionVal={bot?.status != BotStatus.TEMPORARY}
                  isBotWaitingComposition={isBotWaitingComposition}
                />
              </AppGrid>
            ))
          )}
        </AppGrid>
      </Box>
      {/* <ModalSetBotComposition
        open={visibleSetComposition}
        onClose={closeSetComposition}
        botCompositions={compositions as BotCompositions[]}
        bot={bot}
      /> */}
    </CardTopItem>
  );
};
