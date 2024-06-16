'use client';

import { CardWhiteShadow } from '@/components/Card';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalBackTest } from '@/components/modal/ModalBackTest';
import { ModalCopyBot } from '@/components/modal/ModalCopyBot';
import { ModalSubmitBot } from '@/components/modal/ModalSubmitBot';
import { BotDetailTemporaryMoreInfoPopover } from '@/components/popover/BotDetailTemporaryPopoverActionInfo';
import { Info24Svg } from '@/components/svgs/Info24';
import { useVisible } from '@/hooks/UseVisible';
import { BotAction } from '@/interface/bot-interface/bot-action-interface';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Box,
  Button,
  Popover,
  Stack,
  SxProps,
  popoverClasses,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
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

const ButtonRunBacktest = styled(Button)(({ theme }) => ({
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));

export function BotDetailAction({ action }: { action: BotAction }) {
  const search = useSearchParams();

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

  const t = useTranslations('index');

  const isBotTemporary = !!search?.get('bot_temporary');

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

  const renderBotAction = () => {
    if (isBotTemporary) {
      return (
        <>
          <Stack justifyContent='space-between' spacing={3}>
            <ButtonRunBacktest fullWidth onClick={openModalBackTest}>
              {t('btn_run_backtest')}
            </ButtonRunBacktest>
            <Button
              fullWidth
              className='custom'
              variant='contained'
              onClick={openModalSubmitBot}
            >
              {t('btn_submit_bot')}
            </Button>
          </Stack>
          <BotDetailTemporaryMoreInfoPopover mt={2} />
        </>
      );
    } else {
      return (
        <Stack justifyContent='space-between' alignItems='center'>
          <Button
            className='custom'
            variant='contained'
            sx={{ maxWidth: 269, width: '100%' }}
            onClick={() => {
              if (action === BotAction.COPY_BOT) {
                openModalCopyBot();
              }
            }}
          >
            {action === BotAction.COPY_BOT && t('btn_copy_bot')}
            {action === BotAction.RUN_BOT && t('btn_run_bot')}
          </Button>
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
            <div>{t('label_in_which')}</div>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>{t('label_bot_percent')}</div>
              <div> {t('span_bot')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={0.5}>
              <div style={{ color: '#E45F35' }}>{t('label_alpha_percent')}</div>
              <div>{t('span_alpha')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>
                {t('label_bluequant_percent')}
              </div>
              <div>{t('span_bluequant')}</div>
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
      <ModalCopyBot
        totalAlpha={0}
        open={visibleModalCopyBot}
        handleClose={closeModalCopyBot}
      />
    </CardWhiteShadow>
  );
}
