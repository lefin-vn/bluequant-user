import { CardWhiteShadow } from '@/components/card/Card';
import { EmptyCard } from '@/components/card/EmptyCard';
import { TemporaryBotCard } from '@/components/card/TemporaryBotCard';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { NavigationLink } from '@/components/NavigationLink';
import { BotStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { useIntlRouter } from '@/navigation';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { Alert, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

export function UserBotTemporaryList({
  userInfo,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  isMyProfile?: boolean;
}) {
  const { botList, botTemporaries } = useAppSelector(getBotSlice);
  useFetchBotList({
    status: BotStatus.TEMPORARY,
    creatorId: userInfo.id,
  });
  const t = useTranslations('index');
  const route = useIntlRouter();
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
        {t('total_bots', { totalBot: `${botList.meta?.itemCount || 0} / 3` })}
      </Typography>
      {botTemporaries.length >= 3 && (
        <Alert severity='warning' variant='filled' sx={{ marginY: 1.5 }}>
          {`${t('warning_max_temporary')} `}
        </Alert>
      )}
      {botList && botList.data?.length > 0 ? (
        <AppGrid container spacing={2.5} sx={{ pt: 1.5 }}>
          {React.Children.toArray(
            botList.data?.map((item: any) => (
              <AppGrid xs={12} sm={3}>
                <TemporaryBotCard bot={item} />
              </AppGrid>
            ))
          )}
          {botTemporaries.length < 3 && (
            <AppGrid xs={12} sm={3}>
              <EmptyCard onClick={() => route.push('/create-bot', {})} />
            </AppGrid>
          )}
        </AppGrid>
      ) : (
        <Stack flexDirection={'column'}>
          <EmptyData />
          <EmptyCard onClick={() => route.push('/create-bot', {})} />
        </Stack>
      )}
    </CardWhiteShadow>
  );
}
