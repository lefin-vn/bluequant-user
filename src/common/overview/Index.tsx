import { AppGrid } from '@/components/Grid';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { ProfileInfoShare } from '@/common/profile/ProfileInfo';
import { ProfilePerformanceShare } from '../profile/ProfilePerformance';
import { ProfileStatsShare } from '@/common/profile/ProfileStats';
import { Stack } from '@mui/material';
import { UserOverviewTopAlpha } from './UserOverviewTopAlpha';
import { UserOverviewTopBot } from './UserOverviewTopBot';

export const UserOverview = ({
  isAuthorPage = false,
}: {
  isAuthorPage?: boolean;
}) => {
  useFetchAlphaList({ take: 8 });
  useFetchBotList({ take: 8 });

  return (
    <AppGrid spacing={1} container>
      <AppGrid xs={12} sm={4}>
        <ProfilePerformanceShare />
        <ProfileInfoShare />
      </AppGrid>
      <AppGrid xs={12} sm={8}>
        <Stack direction='column' spacing={1}>
          <ProfileStatsShare />
          <UserOverviewTopBot isAuthorPage={isAuthorPage} />
          <UserOverviewTopAlpha isAuthorPage={isAuthorPage} />
        </Stack>
      </AppGrid>
    </AppGrid>
  );
};
