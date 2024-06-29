'use client';

import { AlphaListShare } from '@/common/alpha/AlphaList';
import { BotListShare } from '@/common/bot/BotList';
import { ProfileBannerShare } from '@/common/profile/ProfileBanner';
import { AlphaContextProvider } from '@/context/AlphaContext';
import { BotContextProvider } from '@/context/BotContext';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVisible } from '@/hooks/use-visible';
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
import { Box, Button, Stack, Theme, useMediaQuery } from '@mui/material';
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
import { CreateAlphaFC } from './UserCreateAlpha';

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
  const {
    open: CreateAlpha,
    handleOpen: openCreateAlpha,
    handleClose: closeCreateAlpha,
  } = useVisible();

  return (
    userInfo && (
      <DefaultLayout background={isSmDown ? '#FCFCFC' : '#F4F4F4'}>
        <UserBreadCrumbsNav />
        <ProfileBannerShare isUserPage={true} />
        <UserContent userInfo={userInfo}>
          <UserTab
            tab={tab}
            updateTab={(tab: IUserPageTab) => {
              tab === IUserPageTab.OVERVIEW
                ? router.push('/user')
                : router.push(`/user?tab=${tab}`);
            }}
          >
            <UserSubTab tab={tab} />
            {tab === IUserPageTab.ALPHA && (
              <Stack
                justifyContent='flex-end'
                position={'absolute'}
                bottom={isSmDown ? '' : 0}
                top={isSmDown ? '198px' : ''}
                padding={2}
                width={'100%'}
                alignItems='center'
              >
                <Button
                  onClick={openCreateAlpha}
                  className='custom'
                  variant='outlined'
                >
                  {t('create_new_alpha')}
                </Button>
              </Stack>
            )}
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
                <CreateAlphaFC
                  open={CreateAlpha}
                  handleClose={closeCreateAlpha}
                />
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
