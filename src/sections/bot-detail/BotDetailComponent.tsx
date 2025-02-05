'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { AlertTextAndLoading } from '@/common/info/AlertTextAndLoading';
import { AppGrid } from '@/components/Grid';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { Info24Svg } from '@/components/svgs/Info24';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto, BotUserStatistic } from '@/dto/bot-dto/bot-dto';
import {
  BotAction,
  BotStatus,
  BotTabName,
  BotTransactionStatus,
} from '@/dto/bot-dto/bot.enum';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import {
  Box,
  Hidden,
  Stack,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Fragment, useContext } from 'react';
import { BotDetailAction } from './BotDetailAction';
import { BotDetailAumChart } from './BotDetailAumChart';
import { BotDetailFeesChart } from './BotDetailFeesChart';
import { BotDetailInfo } from './BotDetailInfo';
import { BotDetailPnlChart } from './BotDetailPnlChart';
import { BotDetailStats } from './BotDetailStats';
import { BotDetailStructure } from './BotDetailStructure';
import { BotDetailTab } from './BotDetailTab';
import { EmailNotificationsAlphaBot } from '@/components/EmailNotificationsAlphaBot';
import { useCheckBotIsWaitComposition } from '@/hooks/fetch/use-check-bot-wait-composition';
import { NotPermissionAccess } from '@/common/NotPermissionAccess';
import { IAppStatus } from '@/dto/common.dto';

export const MainBacktestProcess = styled(CardWhiteShadow)(({ theme }) => ({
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
  const { bot } = useContext(ServerSideContext);
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { isBotWaitingComposition } = useCheckBotIsWaitComposition({
    botId: bot?.id,
  });
  const { myProfile } = useAppSelector(getUserSlice);

  const search = useSearchParams();
  const isBotTemporary = bot?.status === BotStatus.TEMPORARY;
  const tabSearch = search?.get('bot_tab');
  const tab = BotTabName[tabSearch || ''] || BotTabName.CHART;

  const haveCopied = bot?.botUserStatistics
    ?.slice()
    .reverse()
    .find((item) => item.userId === myProfile?.id);

  const botAction =
    haveCopied && haveCopied.status === BotTransactionStatus.RUNNING
      ? BotAction.STOP_BOT
      : BotAction.RUN_BOT;

  const isCreatedBot = myProfile && bot?.creator?.id === myProfile?.id;

  const renderChartContent = () => {
    if (isBotTemporary) {
      return (
        <MainBacktestProcess>
          <AppSvgIcon icon={<Info24Svg />} width={24} height={24} />
          <Typography sx={{ p: 2 }}>{t('please_submit_bot')}</Typography>
        </MainBacktestProcess>
      );
    }

    if (!bot?.pnlPath) {
      return (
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
                {t('backtest_in_process')}
                {isCreatedBot &&
                  (myProfile?.email && myProfile?.isEmailVerify ? (
                    <Box>{t('email_notifications_process_completed')}</Box>
                  ) : (
                    <EmailNotificationsAlphaBot
                      textNoEmail={t('need_email_verify_process_completed')}
                      textNoVerify={t('email_not_verify_process_completed')}
                    />
                  ))}
              </Box>
            }
          />
        </Stack>
      );
    }

    return (
      <Fragment>
        <BotDetailPnlChart isShowSinceDOB id={Number(bot?.id)} />
        <BotDetailFeesChart />
        <BotDetailAumChart bot={bot as BotDto} />
      </Fragment>
    );
  };

  if (
    !isCreatedBot &&
    (bot?.status === BotStatus.TEMPORARY ||
      bot?.approveStatus !== IAppStatus.APPROVED)
  )
    return <NotPermissionAccess />;

  return (
    <DefaultLayout>
      <Box>
        <Hidden smDown>
          <BreadCrumbsNav />
        </Hidden>
        {bot && (
          <AppContainer sx={{ pt: isSmDown ? 2 : 10, pb: 20 }} maxWidth='xl'>
            <ChildPaddingContainer>
              <BotDetailInfo bot={bot} />
              <AppGrid container sx={{ pt: 3 }} columnSpacing={1}>
                <Hidden smUp>
                  {bot.pnlPath && (
                    <AppGrid xs={12}>
                      <BotDetailStats />
                    </AppGrid>
                  )}
                  <AppGrid xs={12} sx={{ pt: 1 }}>
                    <BotDetailAction
                      action={
                        !!haveCopied || isCreatedBot
                          ? botAction
                          : BotAction.COPY_BOT
                      }
                      bot={bot as BotDto}
                      isCreatedBot={isCreatedBot}
                      myBotTransaction={haveCopied as BotUserStatistic}
                    />
                  </AppGrid>
                </Hidden>
                <AppGrid
                  xs={12}
                  sm={bot.pnlPath ? 8 : 12}
                  sx={{ ...(isSmDown && { pt: 3 }) }}
                >
                  <BotDetailTab />
                  <Box pt={1} pb={{ xs: 0, sm: 20 }}>
                    {tab === BotTabName.CHART && renderChartContent()}

                    {tab === BotTabName.BOT_STRUCTURE && (
                      <BotDetailStructure
                        bot={bot}
                        isBotTemporary={isBotTemporary}
                        isCreatedBot={isCreatedBot}
                        isBotWaitingComposition={isBotWaitingComposition}
                      />
                    )}
                  </Box>
                </AppGrid>
                {bot.pnlPath && (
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
                          myBotTransaction={haveCopied as BotUserStatistic}
                          isBotWaitingComposition={isBotWaitingComposition}
                        />
                      </Box>
                    </AppGrid>
                  </Hidden>
                )}
              </AppGrid>
            </ChildPaddingContainer>
          </AppContainer>
        )}
      </Box>
    </DefaultLayout>
  );
};
