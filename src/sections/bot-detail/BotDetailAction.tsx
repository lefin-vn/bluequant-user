'use client';

import { AlertTextAndLoading } from '@/common/info/AlertTextAndLoading';
import { CardWhiteShadow } from '@/components/card/Card';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalBackTest } from '@/components/modal/ModalBackTest';
import { ModalCopyBot } from '@/components/modal/ModalCopyBot';
import { ModalDepositBot } from '@/components/modal/ModalDepositBot';
import { ModalRunBot } from '@/components/modal/ModalRunBot';
import { ModalSubmitBot } from '@/components/modal/ModalSubmitBot';
import { ModalViewDetailInvest } from '@/components/modal/ModalViewDetailInvest';
import { BotDetailTemporaryMoreInfoPopover } from '@/components/popover/BotDetailTemporaryPopoverActionInfo';
import { Info24Svg } from '@/components/svgs/Info24';
import { BotDto, BotUserStatistic } from '@/dto/bot-dto/bot-dto';
import { BotAction, BotStatus } from '@/dto/bot-dto/bot.enum';
import { IAppStatus } from '@/dto/common.dto';
import { useCheckBotIsWaitComposition } from '@/hooks/fetch/use-check-bot-wait-composition';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import { HelperUtil } from '@/utils/helper';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Alert,
  Box,
  Button,
  Popover,
  Stack,
  SxProps,
  popoverClasses,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useState } from 'react';

const PopoverInfoAnchor = styled(Popover)(({ theme }) => ({
  [`& .${popoverClasses.paper}`]: {
    width: 300,
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 6px 32px',
    borderRadius: 12,
    [`${theme.breakpoints.down('sm')}`]: {
      left: 'unset !important',
      right: 30,
    },
  } as SxProps,
}));

const AlertApproveAmin = styled(Alert)(({ theme }) => ({
  padding: '4px 16px',
  borderRadius: '12px',
  width: 'fit-content',
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
  },
  '& .MuiAlert-icon': {
    alignItems: 'center',
  },
}));

export function BotDetailAction({
  action,
  bot,
  isCreatedBot,
  myBotTransaction,
}: {
  action: BotAction;
  bot: BotDto;
  isCreatedBot?: boolean;
  myBotTransaction: BotUserStatistic;
}) {
  const {
    open: visibleModalBackTest,
    handleOpen: openModalBackTest,
    handleClose: closeModalBackTest,
  } = useVisible();

  const {
    open: visibleModalSubmitBot,
    handleOpen: openModalSubmitBot,
    handleClose: closeModalSubmitBot,
  } = useVisible();

  const {
    open: visibleModalCopyBot,
    handleOpen: openModalCopyBot,
    handleClose: closeModalCopyBot,
  } = useVisible();

  const {
    open: visibleModalStopBot,
    handleOpen: openModalStopBot,
    handleClose: closeModalStopBot,
  } = useVisible();

  const {
    open: visibleModalRunBot,
    handleOpen: openModalRunBot,
    handleClose: closeModalRunBot,
  } = useVisible();

  const {
    open: visibleModalDepositBot,
    handleOpen: handleOpenModalDepositBot,
    handleClose: handleCloseModalDepositBot,
  } = useVisible();

  const {
    isBotWaitingComposition,
    isLoading: isLoadingCheckBotWaitingComposition,
  } = useCheckBotIsWaitComposition({ botId: bot?.id as any });

  console.log(
    'isBotWaitingComposition: ',
    isBotWaitingComposition,
    isLoadingCheckBotWaitingComposition
  );

  const router = useIntlRouter();

  const t = useTranslations('index');

  const isBotTemporary = bot.status === BotStatus.TEMPORARY;

  const [openAccountMenu, setOpenDrawer] = useState<HTMLButtonElement | null>(
    null
  );

  const open = Boolean(openAccountMenu);
  const id = open ? 'account-popover' : undefined;

  const handleClick = (event: any) => {
    setOpenDrawer(event.currentTarget);
  };

  const handleClose = () => {
    setOpenDrawer(null);
  };

  const isActionStop = action === BotAction.STOP_BOT;

  const renderBotAction = () => {
    if (isBotTemporary && isCreatedBot) {
      return (
        <>
          <Stack justifyContent='space-between' spacing={3}>
            <Button
              fullWidth
              className='custom'
              variant='contained'
              onClick={() => router.push(`/submit-bot/${bot.slug}_${bot.id}`)}
            >
              {t('submit_bot')}
            </Button>
          </Stack>
          <BotDetailTemporaryMoreInfoPopover mt={2} />
        </>
      );
    } else {
      return (
        <Stack justifyContent='space-between' alignItems='center' gap={1.5}>
          <Button
            className={!isActionStop ? 'custom' : ''}
            variant='contained'
            sx={{ maxWidth: 269, width: '100%' }}
            color={isActionStop ? 'error' : 'inherit'}
            onClick={() => {
              if (action === BotAction.COPY_BOT) {
                HelperUtil.checkLogin(openModalCopyBot);
              }
              if (action === BotAction.RUN_BOT) {
                HelperUtil.checkLogin(openModalRunBot);
              }
              if (action === BotAction.STOP_BOT) {
                HelperUtil.checkLogin(openModalStopBot);
              }
            }}
          >
            {action === BotAction.COPY_BOT && t('copy_bot')}
            {action === BotAction.RUN_BOT && t('run_bot')}
            {action === BotAction.STOP_BOT && t('stop')}
          </Button>

          {action === BotAction.STOP_BOT && t('stop') && (
            <Button
              sx={{ width: '100%' }}
              variant='contained'
              className='custom'
              onClick={handleOpenModalDepositBot}
            >
              {t('invest_more')}
            </Button>
          )}
          <AppSvgIcon
            onClick={handleClick}
            height={24}
            width={24}
            icon={<Info24Svg />}
          />
        </Stack>
      );
    }
  };

  if (
    bot?.approveStatus === IAppStatus.PENDING &&
    bot.status === BotStatus.REGULAR &&
    bot?.pnlPath
  ) {
    return (
      <AlertApproveAmin variant='filled' severity='warning'>
        {t('bot_waiting_admin_approval')}
      </AlertApproveAmin>
    );
  }

  if (
    bot?.approveStatus === IAppStatus.REJECTED ||
    (bot?.approveStatus === IAppStatus.PENDING &&
      bot.status === BotStatus.REGULAR)
  ) {
    return null;
  }

  if (bot.approveStatus === IAppStatus.APPROVED && isBotWaitingComposition) {
    return <AlertTextAndLoading text={t('alert_wait_bot_composition')} />;
  }

  // <Box mt={1}>
  //   <AlertTextAndLoading text={t('bot_is_preparing')} />
  // </Box>;

  return (
    <CardWhiteShadow>
      {renderBotAction()}
      <PopoverInfoAnchor
        id={id}
        open={open}
        anchorEl={openAccountMenu}
        onClose={handleClose}
        disableScrollLock
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ p: 1 }}>
          <Stack alignItems={'center'}>
            <div>{t('in_which')}</div>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>2%</div>
              <div>{t('for_the_bot_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={0.5}>
              <div style={{ color: '#E45F35' }}>16%</div>
              <div>{t('for_the_alpha_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>2%</div>
              <div>{t('for_bluequant_platform')}</div>
            </Stack>
          </Stack>
        </Box>
      </PopoverInfoAnchor>
      {isBotTemporary && (
        <Fragment>
          <ModalBackTest
            open={visibleModalBackTest}
            onClose={closeModalBackTest}
          />
          <ModalSubmitBot
            open={visibleModalSubmitBot}
            onClose={closeModalSubmitBot}
          />
        </Fragment>
      )}
      <ModalDepositBot
        open={visibleModalDepositBot}
        handleClose={handleCloseModalDepositBot}
        bot={bot as any}
        totalDeposit={myBotTransaction?.totalDeposit}
      />
      <ModalCopyBot
        totalAlpha={0}
        open={visibleModalCopyBot}
        handleClose={closeModalCopyBot}
        bot={bot}
        isOnDetail
      />
      <ModalViewDetailInvest
        open={visibleModalStopBot}
        handleClose={closeModalStopBot}
        isOnDetail
        data={bot}
      />
      <ModalRunBot
        open={visibleModalRunBot}
        handleClose={closeModalRunBot}
        bot={bot}
        isOnDetail
        totalInvest={myBotTransaction?.totalDeposit}
      />
    </CardWhiteShadow>
  );
}
