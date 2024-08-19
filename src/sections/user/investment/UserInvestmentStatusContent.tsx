import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { Fragment } from 'react';
import {
  BtnEdit,
  BtnRun,
  BtnStop,
} from '../styles/user-investment-status-content-style';

export const RenderStatusContent = ({
  status,
  handleOpenAjustInvestment,
  t,
  handleUpdateStatus,
}: {
  status: string;
  handleOpenAjustInvestment: (value) => void;
  t: any;
  handleUpdateStatus: (value) => void;
}) => {
  switch (status) {
    case BotTransactionStatus.RUNNING:
      return (
        <Fragment>
          <BtnStop
            variant='contained'
            onClick={() => handleUpdateStatus(BotTransactionStatus.STOPPED)}
          >
            {t('stop')}
          </BtnStop>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={handleOpenAjustInvestment}
            sx={{
              flex: 2,
            }}
          >
            {t('adjust_investment')}
          </BtnEdit>
        </Fragment>
      );
    case BotTransactionStatus.STOPPED:
      return (
        <Fragment>
          <BtnRun
            variant='contained'
            onClick={() => handleUpdateStatus(BotTransactionStatus.RUNNING)}
          >
            {t('run_bot')}
          </BtnRun>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={handleOpenAjustInvestment}
            sx={{
              flex: 2,
            }}
          >
            {t('adjust_investment')}
          </BtnEdit>
        </Fragment>
      );
  }
};
