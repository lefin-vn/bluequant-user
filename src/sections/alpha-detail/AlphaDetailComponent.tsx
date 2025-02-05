'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { AlertTextAndLoading } from '@/common/info/AlertTextAndLoading';
import { EmailNotificationsAlphaBot } from '@/components/EmailNotificationsAlphaBot';
import { AppGrid } from '@/components/Grid';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { ServerSideContext } from '@/context/ServerSideContext';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { AlphaDetailAumChart } from '@/sections/alpha-detail/AlphaDetailAumChart';
import { AlphaDetailCorrelation } from '@/sections/alpha-detail/AlphaDetailCorrelation';
import { AlphaDetailFeesChart } from '@/sections/alpha-detail/AlphaDetailFeesChart';
import { AlphaDetailInfo } from '@/sections/alpha-detail/AlphaDetailInfo';
import { AlphaDetailPnlChart } from '@/sections/alpha-detail/AlphaDetailPnlChart';
import { AlphaDetailPrice } from '@/sections/alpha-detail/AlphaDetailPrice';
import { AlphaDetailStatistics } from '@/sections/alpha-detail/AlphaDetailStatistics';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { Box, Hidden, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';
import { AlphaDetailHistory } from './AlphaDetailHistory';
import { AlphaDetailUsage } from './AlphaDetailUsage';
import { NotPermissionAccess } from '@/common/NotPermissionAccess';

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
  // useFetchAlphaList({ take: 8 });
  const { myProfile } = useAppSelector(getUserSlice);
  const { alpha } = useContext(ServerSideContext);

  if (
    alpha?.status !== AlphaStatus.APPROVE &&
    myProfile?.id !== alpha?.creatorId
  )
    return <NotPermissionAccess />;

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
          {alpha?.status !== AlphaStatus.FAIL && (
            <>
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
                  <AppGrid xs={12} sm={12}>
                    <Stack
                      sx={{
                        background: '#ffffff',
                        padding: 4,
                        borderRadius: 4,
                        boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
                      }}
                    >
                      <AlertTextAndLoading
                        text={
                          <Box>
                            {t('backtest_alpha_in_process')}
                            {myProfile?.email && myProfile?.isEmailVerify ? (
                              <Box>
                                {t('email_notifications_process_completed')}
                              </Box>
                            ) : (
                              <EmailNotificationsAlphaBot
                                textNoEmail={t(
                                  'need_email_verify_process_completed'
                                )}
                                textNoVerify={t(
                                  'email_not_verify_process_completed'
                                )}
                              />
                            )}
                          </Box>
                        }
                      />
                    </Stack>
                  </AppGrid>
                ) : (
                  <AppGrid xs={12} sm={8}>
                    <AlphaDetailPnlChart isShowSinceDOB />
                    <AlphaDetailFeesChart />
                    <AlphaDetailAumChart />
                  </AppGrid>
                )}
                {alpha?.pnlPath && (
                  <Hidden smDown>
                    <AppGrid xs={4}>
                      <AlphaDetailStatistics />
                      {isNotOwned && <AlphaDetailPrice />}
                      <AlphaDetailUsage />
                      <AlphaDetailHistory />
                    </AppGrid>
                  </Hidden>
                )}
              </AppGrid>
              <AlphaDetailCorrelation />
            </>
          )}
        </ChildPaddingContainer>
      </MainContainer>
    </DefaultLayout>
  );
}
