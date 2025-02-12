import { ProfileAUMChartStatistic } from '@/common/profile/ProfileAUMChartStatistic';
import { ProfileInfoShare } from '@/common/profile/ProfileInfo';
import { AppGrid } from '@/components/Grid';
import { AlphaSort, AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getUserStatisticStart } from '@/redux/slices/user-slice';
import { useAppDispatch } from '@/redux/store';
import { MainUserContentTab } from '@/sections/user/styles/user-component-style';
import { Stack } from '@mui/material';
import { useEffect } from 'react';
import { ProfileStatisticShare } from '../../../common/profile/ProfilePerformance';
import { UserOverviewTopAlpha } from './UserOverviewTopAlpha';
import { UserOverviewTopBot } from './UserOverviewTopBot';
import { ProfileAlphaAumChart } from '@/common/profile/ProfileAlphaAumChart';
import { ProfileBotAumChart } from '@/common/profile/ProfileBotAumChart';
import { BotStatus } from '@/dto/bot-dto/bot.enum';

type UserOverviewProps = {
  isMyProfile?: boolean;
  userInfo: UserDto;
  relativePathUrl: string;
};

export const UserOverview = ({
  isMyProfile = false,
  userInfo,
  relativePathUrl,
}: UserOverviewProps) => {
  const dispatch = useAppDispatch();
  useFetchAlphaList({
    creatorId: userInfo.id,
    take: 6,
    orderBy: AlphaSort.topReturnMonth,
    status: AlphaStatus.APPROVE,
  });
  useFetchBotList({
    take: 6,
    creatorId: userInfo.id,
    orderBy: 'botStatistic.rOneMonth',
    status: BotStatus.REGULAR,
    isApproved: true,
  });
  useEffect(() => {
    userInfo.id && dispatch(getUserStatisticStart({ id: userInfo.id }));
  }, [userInfo.id]);

  return (
    <MainUserContentTab>
      <AppGrid spacing={1} container>
        <AppGrid xs={12} sm={4}>
          <ProfileStatisticShare />
          <ProfileInfoShare userInfo={userInfo} />
        </AppGrid>
        <AppGrid xs={12} sm={8}>
          <Stack direction='column' spacing={1}>
            {/* <ProfileAUMChartStatistic userInfo={userInfo} /> */}
            <ProfileAlphaAumChart userInfo={userInfo} />
            <ProfileBotAumChart userInfo={userInfo} />
            <UserOverviewTopBot
              isMyProfile={isMyProfile}
              relativePathUrl={relativePathUrl}
            />
            <UserOverviewTopAlpha relativePathUrl={relativePathUrl} />
          </Stack>
        </AppGrid>
      </AppGrid>
    </MainUserContentTab>
  );
};
