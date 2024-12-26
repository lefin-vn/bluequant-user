import { BotUserStatistic } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { useState } from 'react';
import { useVisible } from './use-visible';

export function useInvestmentAction() {
  const [botStatistics, setBotStatistics] = useState<BotUserStatistic>();

  const {
    open: visibleModalDepositBot,
    handleOpen: handleOpenModalDepositBot,
    handleClose: handleCloseModalDepositBot,
  } = useVisible();

  const {
    open: visibleModalRunBot,
    handleOpen: handleOpenModalRunBot,
    handleClose: closeModalRunBot,
  } = useVisible();

  const {
    open: visibleModalStopBot,
    handleOpen: openModalStopBot,
    handleClose: closeModalStopBot,
  } = useVisible();

  const {
    open: visibleModalViewDetail,
    handleOpen: handleOpenModalViewDetail,
    handleClose: handleCloseModalViewDetail,
  } = useVisible();

  const handleUpdateStatus = async (bot, value) => {
    setBotStatistics(bot);
    if (value === BotTransactionStatus.RUNNING) {
      handleOpenModalRunBot();
    } else {
      openModalStopBot();
    }
  };

  const openInvestMore = (bot: BotUserStatistic) => {
    handleOpenModalDepositBot();
    setBotStatistics(bot);
  };
  const openViewDetail = (bot: BotUserStatistic) => {
    handleOpenModalViewDetail();
    setBotStatistics(bot);
  };

  return {
    visibleModalDepositBot,
    handleOpenModalDepositBot,
    handleCloseModalDepositBot,
    visibleModalRunBot,
    closeModalRunBot,
    visibleModalStopBot,
    closeModalStopBot,
    visibleModalViewDetail,
    handleCloseModalViewDetail,
    handleUpdateStatus,
    openInvestMore,
    botStatistics,
    openViewDetail,
  };
}
