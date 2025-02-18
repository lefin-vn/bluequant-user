'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { ProfileBannerShare } from '@/common/profile/ProfileBanner';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IUserPageTab } from '@/dto/user-dto/user.enum';
import { useIntlRouter } from '@/navigation';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { GenerateUtil } from '@/utils/generate';
import { Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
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
import { HistoryComponent } from './history/HistoryComponent';
import { BillingComponent } from './billing/BillingComponent';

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

  const searchParams = useSearchParams();
  const router = useIntlRouter();

  const search = searchParams?.get('tab');
  const tab = IUserPageTab[search || ''] || IUserPageTab.OVERVIEW;

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const relativePathUrl = isMyProfile
    ? `/my-profile`
    : `${GenerateUtil.genUserUrl(userInfo)}`;

  return (
    userInfo && (
      <DefaultLayout background={isSmDown ? '#FCFCFC' : '#F4F4F4'}>
        <BreadCrumbsNav />
        <ProfileBannerShare isMyProfile={isMyProfile} user={userInfo} />
        <UserContent userInfo={userInfo} isMyProfile={isMyProfile}>
          <UserTab
            tab={tab}
            changeTab={(tab: IUserPageTab) => {
              tab === IUserPageTab.OVERVIEW
                ? router.push(relativePathUrl)
                : router.push(`${relativePathUrl}?tab=${tab}`);
            }}
            isMyProfile={isMyProfile}
          />

          {tab === IUserPageTab.OVERVIEW && (
            <UserOverview
              userInfo={userInfo}
              relativePathUrl={relativePathUrl}
            />
          )}
          {tab === IUserPageTab.BOT && (
            <UserBot
              relativePathUrl={relativePathUrl}
              isMyProfile={isMyProfile}
              userInfo={userInfo}
            />
          )}
          {tab === IUserPageTab.WALLET && <UserWallet userInfo={userInfo} />}
          {tab === IUserPageTab.INVESTMENT &&
            (isSmDown ? (
              <UserInvestmentMobile
                isMyProfile={!!isMyProfile}
                userInfo={userInfo}
              />
            ) : (
              <UserInvestment userInfo={userInfo} isMyProfile={isMyProfile} />
            ))}
          {tab === IUserPageTab.ALPHA && (
            <UserAlpha
              isMyProfile={isMyProfile}
              userInfo={userInfo}
              relativePathUrl={relativePathUrl}
            />
          )}
          {tab === IUserPageTab.API && (
            <UserApi userInfo={userInfo} isMyProfile={isMyProfile} />
          )}
          {tab === IUserPageTab.FAVORITE && (
            <UserFavorite isMyProfile={isMyProfile} userInfo={userInfo} />
          )}
          {tab === IUserPageTab.HISTORY && (
            <HistoryComponent userInfo={userInfo} />
          )}
          {tab === IUserPageTab.BILLING && <BillingComponent />}
        </UserContent>
      </DefaultLayout>
    )
  );
};
