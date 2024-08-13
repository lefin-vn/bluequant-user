'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotAction, BotStatus, BotTabName } from '@/dto/bot-dto/bot.enum';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import {
  Backdrop,
  Box,
  CircularProgress,
  Hidden,
  Stack,
  Theme,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment, useContext, useState } from 'react';
import { BotDetailAction } from './BotDetailAction';
import { BotDetailAumChart } from './BotDetailAumChart';
import { BotDetailFeesChart } from './BotDetailFeesChart';
import { BotDetailInfo } from './BotDetailInfo';
import { BotDetailPnlChart } from './BotDetailPnlChart';
import { BotDetailStats } from './BotDetailStats';
import { BotDetailStructure } from './BotDetailStructure';
import { BotDetailTab } from './BotDetailTab';
import { BotTemporaryDetailStructure } from './BotTemporaryDetailStructure';
import { ServerSideContext } from '@/context/ServerSideContext';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { toast } from 'react-toastify';
import { GenerateUtil } from '@/utils/generate';

// #RESPONSIVE
export const BotDetailComponent = () => {
  const t = useTranslations('index');
  const { bot, setBot } = useContext(ServerSideContext);
  const [isLoading, setIsLoading] = useState(false);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const search = useSearchParams();
  // const isBotTemporary =
  //   botdetail?.bot?.status === BotStatus.TEMPORARY ||
  //   !!search?.get('bot_temporary');
  const isBotTemporary = bot?.status === BotStatus.TEMPORARY;
  const tabSearch = search?.get('bot_tab');
  const tab = BotTabName[tabSearch || ''] || BotTabName.CHART;
  const handleEditBot = async (bot) => {
    try {
      setIsLoading(true);
      await botAuthRequest.update(bot?.id, bot);
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'temporary_bot'));
      const response = await botRequest.getDetail(bot?.id as number);
      setBot && setBot(response);
      setIsLoading(false);
    } catch (error: any) {
      setIsLoading(false);
      toast.error(error.data.message);
    }
  };
  return (
    <DefaultLayout>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      </Backdrop>
      <Box>
        <Hidden smDown>
          <BreadCrumbsNav />
        </Hidden>
        <AppContainer sx={{ pt: isSmDown ? 2 : 10, pb: 20 }} maxWidth='xl'>
          <ChildPaddingContainer>
            <BotDetailInfo bot={bot} handleEditBot={handleEditBot} />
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
                    <BotTemporaryDetailStructure bot={bot} />
                  )}
                  {tab === BotTabName.BOT_STRUCTURE && !isBotTemporary && (
                    <BotDetailStructure bot={bot} />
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
