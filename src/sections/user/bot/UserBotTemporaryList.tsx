import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyCard } from '@/components/card/EmptyCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { ModalLayout, setModalFullLayout } from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { BotCard } from '@/sections/bot-list/BotCard';
import { Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useContext } from 'react';

export function UserBotTemporaryList({
  isMyProfile = false,
}: {
  isMyProfile?: boolean;
}) {
  const { botList } = useAppSelector(getBotSlice);
  const { myProfile } = useAppSelector(getUserSlice);
  const { user } = useContext(ServerSideContext);
  const creatorId = isMyProfile ? myProfile?.id : user?.id;
  useFetchBotList({
    status: BotStatus.TEMPORARY,
    creatorId,
  });
  const t = useTranslations('index');
  const dispatch = useAppDispatch();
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
        {t('total_bots', { totalBot: botList.meta?.itemCount || 0 })}
      </Typography>
      {botList && botList.data?.length > 0 ? (
        <AppGrid container spacing={2.5} sx={{ pt: 1.5 }}>
          {React.Children.toArray(
            botList.data?.map((item: any) => (
              <AppGrid xs={12} sm={3}>
                <BotCard
                  bot={item}
                  isMyProfile={isMyProfile}
                  botUserStatistic={item?.botUserStatistics?.find(
                    (value) => value.userId === creatorId
                  )}
                />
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
