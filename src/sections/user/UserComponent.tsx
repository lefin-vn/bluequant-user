'use client';

import { ProfileBannerShare } from '@/common/profile/ProfileBanner';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IUserPageTab } from '@/interface/user-interface/user-tab-interface';
import { useIntlRouter } from '@/navigation';
import { getUserTabSlice } from '@/redux/slices/user-tab-slice';
import { useAppSelector } from '@/redux/store';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { UserContent } from './UserContent';
import { UserTab } from './UserTab';
import { UserAlpha } from './alpha/UserAlpha';
import { UserApi } from './api/UserApi';
import { UserBot } from './bot/UserBot';
import { UserFavorite } from './favourite/UserFavorite';
import { UserInvestment } from './investment/UserInvestment';
import { UserInvestmentMobile } from './investment/UserInvestmentMobile';
import { UserOverview } from './overview/UserOverview';
import { UserWallet } from './wallet/UserWallet';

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
        <BreadCrumbsNav />
        <ProfileBannerShare isUserPage={true} />
        <UserContent userInfo={userInfo}>
          <UserTab
            tab={tab}
            changeTab={(tab: IUserPageTab) => {
              tab === IUserPageTab.OVERVIEW
                ? router.push('/my-profile')
                : router.push(`/my-profile?tab=${tab}`);
            }}
          />

          {tab === IUserPageTab.OVERVIEW && <UserOverview />}
          {tab === IUserPageTab.BOT && <UserBot />}
          {tab === IUserPageTab.WALLET && <UserWallet />}
          {tab === IUserPageTab.INVESTMENT &&
            (isSmDown ? <UserInvestmentMobile /> : <UserInvestment />)}
          {tab === IUserPageTab.ALPHA && <UserAlpha />}
          {tab === IUserPageTab.API && <UserApi />}
          {tab === IUserPageTab.FAVORITE && <UserFavorite />}
        </UserContent>
      </DefaultLayout>
    )
  );
};
