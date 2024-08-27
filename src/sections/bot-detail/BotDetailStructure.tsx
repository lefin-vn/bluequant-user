'use client';

import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppBackdrop } from '@/components/AppBackdrop';
import { CardTopItem } from '@/components/card/Card';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotCompositions, BotDto } from '@/dto/bot-dto/bot-dto';
import { botRequest } from '@/request/bot.request';
import { Box, Button, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import 'swiper/css';
import { BotTemporaryAlphaCard } from './BotTemporaryAlphaCard';
import { AppGrid } from '@/components/Grid';
import React from 'react';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { useAppDispatch } from '@/redux/store';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useVisible } from '@/hooks/use-visible';
import { ModalSetBotComposition } from '@/components/modal/ModalSetBotComposition';

type IBotDetailStructure = {
  bot?: BotDto;
  isCreatedBot?: boolean;
  isBotTemporary: boolean;
};
// REFACTOR DON'T NEED SM MOBILE
export const BotDetailStructure = ({
  bot,
  isCreatedBot,
  isBotTemporary,
}: IBotDetailStructure) => {
  const { setBot } = useContext(ServerSideContext);
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('index');

  const dispatch = useAppDispatch();

  const fetchBotCompositions = async () => {
    try {
      setIsLoading(true);
      const botCompositions = await botRequest.getBotComposition(bot?.id || 0);
      setBot((prev) => ({ ...prev, botCompositions }));
    } catch (error: any) {
      toast.error(error.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!bot?.botCompositions) {
      fetchBotCompositions();
    }
  }, [bot]);

  const {
    open: visibleSetComposition,
    handleOpen: openSetComposition,
    handleClose: closeSetComposition,
  } = useVisible();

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
          {t('total_alphas_val', { value: bot?.botCompositions?.length })}
        </Typography>
        <Stack spacing={2}>
          <Button
            variant='contained'
            className='custom'
            onClick={openSetComposition}
          >
            {t('setting_composition')}
          </Button>
          {isCreatedBot && isBotTemporary && (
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
            bot?.botCompositions?.map((item, index) => (
              <AppGrid key={index} xs={12} sm={6}>
                <BotTemporaryAlphaCard
                  alphaStatistic={item.alpha.alphaStatistic}
                  alpha={item.alpha}
                  structureVal={item.value}
                />
              </AppGrid>
            ))
          )}
        </AppGrid>
      </Box>
      <ModalSetBotComposition
        open={visibleSetComposition}
        onClose={closeSetComposition}
        botCompositions={bot?.botCompositions as BotCompositions[]}
      />
    </CardTopItem>
  );
};
