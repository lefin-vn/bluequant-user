import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { Fragment } from 'react';
import {
  BtnEdit,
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
          >
            {t('adjust_investment')}
          </BtnEdit>
        </Fragment>
      );
    case BotTransactionStatus.STOPPED:
      return (
        <Fragment>
          <BtnStop
            sx={{
              backgroundColor: '#0F8A6F',
              color: '#ffffff',
            }}
            variant='contained'
            onClick={() => handleUpdateStatus(BotTransactionStatus.RUNNING)}
          >
            {t('run_bot')}
          </BtnStop>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={handleOpenAjustInvestment}
          >
            {t('adjust_investment')}
          </BtnEdit>
        </Fragment>
      );
  }
};
