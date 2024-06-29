'use client';

import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { AppGrid } from '@/components/Grid';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { BotAction } from '@/interface/bot-interface/bot-action-interface';
import { BotTabName } from '@/interface/bot-interface/bot-tab-interface';
import { Box, Hidden, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment, useState } from 'react';
import { BotDetailAction } from './BotDetailAction';
import { BotDetailAumChart } from './BotDetailAumChart';
import { BotDetailFeesChart } from './BotDetailFeesChart';
import { BotDetailPnlChart } from './BotDetailPnlChart';
import { BotDetailStats } from './BotDetailStats';
import { BotDetailTab } from './BotDetailTab';
import { BotDetailBreadCrumbsNav } from './BotDetailBreadCrumbsNav';
import { BotDetailInfo } from './BotDetailInfo';
import { BotDetailStructure } from './BotDetailStructure';
import { BotTemporaryDetailStructure } from './BotTemporaryDetailStructure';
import { useSearchParams } from 'next/navigation';

// #RESPONSIVE
export const BotDetailComponent = () => {
  useFetchAlphaList({ take: 8 });

  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const search = useSearchParams();
  const isBotTemporary = !!search?.get('bot_temporary');
  const tabSearch = search?.get('bot_tab');
  const tab = BotTabName[tabSearch || ''] || BotTabName.CHART;

  return (
    <DefaultLayout>
      <Box>
        <Hidden smDown>
          <BotDetailBreadCrumbsNav />
        </Hidden>
        <AppContainer sx={{ pt: isSmDown ? 2 : 10, pb: 20 }} maxWidth='xl'>
          <ChildPaddingContainer>
            <BotDetailInfo />
            <AppGrid container sx={{ pt: 3 }} columnSpacing={1}>
              <Hidden smUp>
                <AppGrid xs={12}>
                  <BotDetailStats />
                </AppGrid>
                <AppGrid xs={12} sx={{ pt: 1 }}>
                  <BotDetailAction action={BotAction.COPY_BOT} />
                </AppGrid>
              </Hidden>
              <AppGrid xs={12} sm={8} sx={{ ...(isSmDown && { pt: 3 }) }}>
                <BotDetailTab />
                <Box pt={0.25} pb={{ xs: 0, sm: 20 }}>
                  {tab === BotTabName.CHART && (
                    <Fragment>
                      <BotDetailPnlChart />
                      <BotDetailFeesChart />
                      <BotDetailAumChart />
                    </Fragment>
                  )}
                  {tab === BotTabName.BOT_STRUCTURE && isBotTemporary && (
                    <BotTemporaryDetailStructure />
                  )}
                  {tab === BotTabName.BOT_STRUCTURE && !isBotTemporary && (
                    <BotDetailStructure />
                  )}
                </Box>
              </AppGrid>
              <Hidden smDown>
                <AppGrid xs={4}>
                  <BotDetailStats />
                  <Box sx={{ mt: 1 }}>
                    <BotDetailAction action={BotAction.COPY_BOT} />
                  </Box>
                </AppGrid>
              </Hidden>
            </AppGrid>
          </ChildPaddingContainer>
        </AppContainer>
      </Box>
    </DefaultLayout>
  );
};
