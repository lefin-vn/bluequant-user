import { ProfileInfoShare } from '@/common/profile/ProfileInfo';
import { ProfileStatsShare } from '@/common/profile/ProfileStats';
import { AppGrid } from '@/components/Grid';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { useFetchUserStatistic } from '@/hooks/fetch/use-fetch-user-statistic';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { MainUserContentTab } from '@/sections/user/styles/user-component-style';
import { Stack } from '@mui/material';
import { ProfilePerformanceShare } from '../../../common/profile/ProfilePerformance';
import { UserOverviewTopAlpha } from './UserOverviewTopAlpha';
import { UserOverviewTopBot } from './UserOverviewTopBot';
import { UserDto } from '@/dto/user-dto/user-dto';

type UserOverviewProps = {
  isAuthorPage?: boolean;
  userInfo?: UserDto;
};

export const UserOverview = ({
  isAuthorPage = false,
  userInfo,
}: UserOverviewProps) => {
  const { myProfile } = useAppSelector(getUserSlice);
  useFetchAlphaList({
    ownerId: myProfile?.id,
    take: 6,
    orderBy: GetAlphaPStatisticsSort.topReturnMonth,
  });
  useFetchBotList({
    take: 6,
    creatorId: myProfile?.id,
    orderBy: 'botStatistic.rOneMonth',
  });
  useFetchUserStatistic();

  return (
    <MainUserContentTab>
      <AppGrid spacing={1} container>
        <AppGrid xs={12} sm={4}>
          <ProfilePerformanceShare />
          <ProfileInfoShare />
        </AppGrid>
        <AppGrid xs={12} sm={8}>
          <Stack direction='column' spacing={1}>
            <ProfileStatsShare userInfo={userInfo} />
            <UserOverviewTopBot isAuthorPage={isAuthorPage} />
            <UserOverviewTopAlpha isAuthorPage={isAuthorPage} />
          </Stack>
        </AppGrid>
      </AppGrid>
    </MainUserContentTab>
  );
};
