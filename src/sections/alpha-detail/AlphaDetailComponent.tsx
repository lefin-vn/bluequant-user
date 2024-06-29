'use client';

import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { AppGrid } from '@/components/Grid';
import { AlphaDetailAumChart } from '@/sections/alpha-detail/AlphaDetailAumChart';
import { AlphaDetailBreadCrumbsNav } from '@/sections/alpha-detail/AlphaDetailBreadCrumbsNav';
import { AlphaDetailCorrelation } from '@/sections/alpha-detail/AlphaDetailCorrelation';
import { AlphaDetailFeesChart } from '@/sections/alpha-detail/AlphaDetailFeesChart';
import { AlphaDetailInfo } from '@/sections/alpha-detail/AlphaDetailInfo';
import { AlphaDetailPnlChart } from '@/sections/alpha-detail/AlphaDetailPnlChart';
import { AlphaDetailPrice } from '@/sections/alpha-detail/AlphaDetailPrice';
import { AlphaDetailStatistics } from '@/sections/alpha-detail/AlphaDetailStatistics';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import {
  Box,
  Hidden,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { AlphaDetailUsage } from './AlphaDetailUsage';
import { AlphaDetailHistory } from './AlphaDetailHistory';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';

const MainContainer = styled(AppContainer)(({ theme }) => ({
  paddingTop: 80,
  paddingBottom: 160,
  [theme.breakpoints.down('sm')]: {
    paddingTop: 60,
  } as SxProps,
}));

export function AlphaDetailComponent({
  isNotOwned = true,
}: {
  isNotOwned?: boolean;
}) {
  const t = useTranslations('index');
  useFetchAlphaList({ take: 8 });

  return (
    <DefaultLayout>
      <AlphaDetailBreadCrumbsNav />
      <MainContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Hidden smDown>
            <Typography variant='h3' component='h1' mb={3}>
              {t('alpha_detail')}
            </Typography>
          </Hidden>
          <AlphaDetailInfo />
          <AppGrid container spacing={2.5} sx={{ mt: 2 }}>
            <Hidden smUp>
              <AppGrid xs={12}>
                <AlphaDetailUsage />
                <AlphaDetailHistory />
                <AlphaDetailStatistics />
                {isNotOwned && <AlphaDetailPrice />}
              </AppGrid>
            </Hidden>
            <AppGrid xs={12} sm={8}>
              <AlphaDetailPnlChart />
              <AlphaDetailFeesChart />
              <AlphaDetailAumChart />
            </AppGrid>
            <Hidden smDown>
              <AppGrid xs={4}>
                <AlphaDetailUsage />
                <AlphaDetailHistory />
                <AlphaDetailStatistics />
                {isNotOwned && <AlphaDetailPrice />}
              </AppGrid>
            </Hidden>
          </AppGrid>
          <AlphaDetailCorrelation />
        </ChildPaddingContainer>
      </MainContainer>
    </DefaultLayout>
  );
}
