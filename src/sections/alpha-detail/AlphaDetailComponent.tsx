'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { Info24Svg } from '@/components/svgs/Info24';
import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { AlphaDetailAumChart } from '@/sections/alpha-detail/AlphaDetailAumChart';
import { AlphaDetailCorrelation } from '@/sections/alpha-detail/AlphaDetailCorrelation';
import { AlphaDetailFeesChart } from '@/sections/alpha-detail/AlphaDetailFeesChart';
import { AlphaDetailInfo } from '@/sections/alpha-detail/AlphaDetailInfo';
import { AlphaDetailPnlChart } from '@/sections/alpha-detail/AlphaDetailPnlChart';
import { AlphaDetailPrice } from '@/sections/alpha-detail/AlphaDetailPrice';
import { AlphaDetailStatistics } from '@/sections/alpha-detail/AlphaDetailStatistics';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { Hidden, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';
import { MainBacktestProcess } from '../bot-detail/BotDetailComponent';
import { AlphaDetailHistory } from './AlphaDetailHistory';
import { AlphaDetailUsage } from './AlphaDetailUsage';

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
  const { alpha } = useContext(ServerSideContext);

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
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

            {alpha?.status == AlphaStatus.PENDING && !alpha.pnlPath ? (
              <AppGrid xs={12} sm={8}>
                <MainBacktestProcess>
                  <AppSvgIcon icon={<Info24Svg />} width={24} height={24} />
                  <Typography sx={{ p: 2 }}>
                    {t('backtest_alpha_in_process')}
                  </Typography>
                </MainBacktestProcess>
              </AppGrid>
            ) : (
              <AppGrid xs={12} sm={8}>
                <AlphaDetailPnlChart isShowSinceDOB />
                <AlphaDetailFeesChart />
                <AlphaDetailAumChart />
              </AppGrid>
            )}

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
