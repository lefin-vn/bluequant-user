'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto, BotUserStatistics } from '@/dto/bot-dto/bot-dto';
import {
  BotAction,
  BotStatus,
  BotTabName,
  BotTransactionStatus,
} from '@/dto/bot-dto/bot.enum';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import { GenerateUtil } from '@/utils/generate';
import {
  Backdrop,
  Box,
  CircularProgress,
  Hidden,
  Stack,
  styled,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment, useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { BotDetailAction } from './BotDetailAction';
import { BotDetailAumChart } from './BotDetailAumChart';
import { BotDetailFeesChart } from './BotDetailFeesChart';
import { BotDetailInfo } from './BotDetailInfo';
import { BotDetailPnlChart } from './BotDetailPnlChart';
import { BotDetailStats } from './BotDetailStats';
import { BotDetailStructure } from './BotDetailStructure';
import { BotDetailTab } from './BotDetailTab';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';
import { IAppStatus, IRequestStatus } from '@/dto/common.dto';
import { CardWhiteShadow } from '@/components/card/Card';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { Info24Svg } from '@/components/svgs/Info24';

const MainBacktestProcess = styled(CardWhiteShadow)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '& svg,path': {
    fill: `${theme.palette.primary.main} !important`,
    width: 48,
    height: 48,
  },
}));

// #RESPONSIVE
export const BotDetailComponent = () => {
  const t = useTranslations('index');
  const { bot, setBot } = useContext(ServerSideContext);
  const [isLoading, setIsLoading] = useState(false);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { myProfile } = useAppSelector(getUserSlice);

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

  const haveCopied = bot?.botUserStatistics?.find(
    (item) => item.userId === myProfile?.id
  );

  const botAction =
    haveCopied && haveCopied.status === BotTransactionStatus.RUNNING
      ? BotAction.STOP_BOT
      : BotAction.RUN_BOT;

  const isCreatedBot = bot?.creator?.id === myProfile?.id;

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
            <BotDetailInfo
              bot={bot}
              handleEditBot={handleEditBot}
              isCreatedBot={isCreatedBot}
            />
            <AppGrid container sx={{ pt: 3 }} columnSpacing={1}>
              <Hidden smUp>
                <AppGrid xs={12}>
                  <BotDetailStats />
                </AppGrid>
                <AppGrid xs={12} sx={{ pt: 1 }}>
                  <BotDetailAction
                    action={
                      !!haveCopied || isCreatedBot
                        ? botAction
                        : BotAction.COPY_BOT
                    }
                    bot={bot as BotDto}
                    isCreatedBot={isCreatedBot}
                    myBotTransaction={haveCopied as BotUserStatistics}
                  />
                </AppGrid>
              </Hidden>
              <AppGrid xs={12} sm={8} sx={{ ...(isSmDown && { pt: 3 }) }}>
                <BotDetailTab />
                <Box pt={1} pb={{ xs: 0, sm: 20 }}>
                  {tab === BotTabName.CHART &&
                    (bot?.approveStatus !== IAppStatus.APPROVED &&
                    !isBotTemporary ? (
                      <MainBacktestProcess>
                        <AppSvgIcon
                          icon={<Info24Svg />}
                          width={24}
                          height={24}
                        />
                        <Typography sx={{ p: 2 }}>
                          {t('backtest_in_process')}
                        </Typography>
                      </MainBacktestProcess>
                    ) : (
                      <Fragment>
                        <BotDetailPnlChart
                          isShowSinceDOB
                          id={Number(bot?.id)}
                        />
                        <BotDetailFeesChart />
                        <BotDetailAumChart bot={bot as BotDto} />
                      </Fragment>
                    ))}

                  {tab === BotTabName.BOT_STRUCTURE && (
                    <BotDetailStructure
                      bot={bot}
                      isBotTemporary={isBotTemporary}
                      isCreatedBot={isCreatedBot}
                    />
                  )}
                </Box>
              </AppGrid>
              <Hidden smDown>
                <AppGrid xs={4}>
                  <BotDetailStats />
                  <Box sx={{ mt: 1 }}>
                    <BotDetailAction
                      action={
                        !!haveCopied || isCreatedBot
                          ? botAction
                          : BotAction.COPY_BOT
                      }
                      bot={bot as BotDto}
                      isCreatedBot={isCreatedBot}
                      myBotTransaction={haveCopied as BotUserStatistics}
                    />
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
