'use client';
import { AppToggle } from '@/components/toggle/AppToggle';
import { UserDto } from '@/dto/user-dto/user-dto';
import { HistoryTab } from '@/dto/user-dto/user.enum';
import { useIntlRouter } from '@/navigation';
import { Box, styled, SxProps } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment } from 'react';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserActionHistories } from './UserActionHistories';
import { EmptyData } from '@/components/EmptyData';
import { CardWhiteShadow } from '@/components/card/Card';
import { BotHistoryOrderTrade } from './BotHistoryOrderTrade';

type Props = {
  userInfo: UserDto;
};

const HistoryContainer = styled(Box)(({ theme }) => ({
  paddingBottom: 60,
  [theme.breakpoints.down('sm')]: {
    paddingLeft: 0,
    paddingRight: 0,
  } as SxProps,
}));

export const HistoryComponent = ({ userInfo }: { userInfo?: UserDto }) => {
  const t = useTranslations('index');
  const route = useIntlRouter();
  const searchParams = useSearchParams();

  const exchangeTabParams = searchParams?.get('historyTab');
  const exchangeTab = exchangeTabParams || HistoryTab.USER;

  const onChangeExchangeTab = (valueParam) => {
    route.push(`/my-profile?tab=HISTORY&historyTab=${valueParam}`, {});
  };

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={300}
          onChange={onChangeExchangeTab}
          defaultValue={exchangeTab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [
              { value: HistoryTab.USER, label: t('user') },
              // { value: HistoryTab.ALPHA, label: t('alpha') },
              { value: HistoryTab.BOT, label: t('bot') },
            ],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        <HistoryContainer maxWidth='xl'>
          {exchangeTab === HistoryTab.USER && (
            <UserActionHistories userInfo={userInfo} />
          )}
          {exchangeTab === HistoryTab.BOT && (
            <BotHistoryOrderTrade userInfo={userInfo} />
          )}
          {exchangeTab === HistoryTab.ALPHA && (
            <>
              <CardWhiteShadow mt={1} sx={{ paddingY: 3 }}>
                <EmptyData />
              </CardWhiteShadow>
            </>
          )}
        </HistoryContainer>
      </MainUserContentTab>
    </Fragment>
  );
};
