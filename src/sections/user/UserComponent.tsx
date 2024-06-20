'use client';

import { AlphaListShare } from '@/common/alpha/AlphaList';
import { BotListShare } from '@/common/bot/BotList';
import { ProfileBannerShare } from '@/common/profile/ProfileBanner';
import { AlphaContextProvider } from '@/context/AlphaContext';
import { BotContextProvider } from '@/context/BotContext';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IUserAlphaBtn } from '@/interface/user-interface/user-alpha-btn-interface';
import {
  IUserBotBtn,
  IUserCreatedBotBtn,
} from '@/interface/user-interface/user-bot-btn-interface';
import { IUserFavoriteBtn } from '@/interface/user-interface/user-favorite-btn-interface';
import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import { useIntlRouter } from '@/navigation';
import { getUserTabSlice } from '@/redux/slices/user-tab-slice';
import { useAppSelector } from '@/redux/store';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { Box, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { UserOverview } from '../../common/overview/Index';
import { UserBreadCrumbsNav } from './UserBreadCrumbsNav';
import { UserContent } from './UserContent';
import { UserSubTab } from './UserSubTab';
import { UserTab } from './UserTab';
import { UserApi } from './api';
import { UserBotTemporaryList } from './bot/UserBotTemporaryList';
import { UserAuthorFavorite } from './favourite/UserAuthorFavorite';
import { UserInvestment } from './investment/UserInvestment';
import { UserInvestmentMobile } from './investment/UserInvestmentMobile';
import { UserWallet } from './wallet';

export const UserComponent = ({
  userInfo,
  loadingGetUserProfile,
  isMyProfile,
}: {
  isMyProfile?: boolean;
  loadingGetUserProfile?: boolean;
  userInfo?: UserDto;
}) => {
  // #toDo: call api user information and get
  const t = useTranslations('index');

  const dispatch = useDispatch();

  const { userBotBtn, userCreatedBotBtn, userAlphaBtn, userFavoriteBtn } =
    useAppSelector(getUserTabSlice);

  const searchParams = useSearchParams();
  const router = useIntlRouter();

  const search = searchParams?.get('tab');
  const tab = IUserPageTab[search || ''] || IUserPageTab.OVERVIEW;

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    userInfo && (
      <DefaultLayout background={isSmDown ? '#FCFCFC' : '#F4F4F4'}>
        <UserBreadCrumbsNav />
        <ProfileBannerShare isUserPage={true} />
        <UserContent
          userInfo={userInfo}
          loadingGetUserProfile={loadingGetUserProfile as any}
        >
          <UserTab
            tab={tab}
            updateTab={(tab: IUserPageTab) => {
              tab === IUserPageTab.OVERVIEW
                ? router.push('/user')
                : router.push(`/user?tab=${tab}`);
            }}
          >
            <UserSubTab tab={tab} />
          </UserTab>
          <Box
            sx={(theme) => ({
              pt: 2,
              pb: 20,
              background: '#F4F4F4',
              [theme.breakpoints.down('sm')]: {
                pb: 10,
                px: 2,
              },
            })}
          >
            {tab === IUserPageTab.OVERVIEW && <UserOverview />}
            {tab === IUserPageTab.BOT &&
              userBotBtn === IUserBotBtn.CREATED_BOT &&
              userCreatedBotBtn === IUserCreatedBotBtn.REGULAR_BOT && (
                <BotContextProvider isCreation={true}>
                  <BotListShare />
                </BotContextProvider>
              )}
            {tab === IUserPageTab.BOT &&
              userBotBtn === IUserBotBtn.CREATED_BOT &&
              userCreatedBotBtn === IUserCreatedBotBtn.TEMPORARY_BOT && (
                <UserBotTemporaryList />
              )}
            {tab === IUserPageTab.BOT &&
              userBotBtn === IUserBotBtn.COPIED_BOT && (
                <BotContextProvider isCreation={false}>
                  <BotListShare />
                </BotContextProvider>
              )}
            {tab === IUserPageTab.WALLET && <UserWallet />}
            {tab === IUserPageTab.INVESTMENT &&
              (isSmDown ? <UserInvestmentMobile /> : <UserInvestment />)}
            {tab === IUserPageTab.ALPHA && (
              <AlphaContextProvider
                isOwned={
                  userAlphaBtn === IUserAlphaBtn.ONWED_ALPHA ? true : false
                }
              >
                <AlphaListShare />
              </AlphaContextProvider>
            )}
            {tab === IUserPageTab.API && <UserApi />}
            {tab === IUserPageTab.FAVORITE &&
              userFavoriteBtn === IUserFavoriteBtn.AUTHOR && (
                <UserAuthorFavorite />
              )}
            {tab === IUserPageTab.FAVORITE &&
              userFavoriteBtn === IUserFavoriteBtn.BOT && <BotListShare />}
            {tab === IUserPageTab.FAVORITE &&
              userFavoriteBtn === IUserFavoriteBtn.ALPHA && <AlphaListShare />}
          </Box>
        </UserContent>
      </DefaultLayout>
    )
  );
};
