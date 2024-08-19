import { Button, Stack, styled } from '@mui/material';
import { IThemeCustom } from '../../theme/theme';

import { Fragment } from 'react';
import {
  BtnEdit,
  BtnStop,
} from '../styles/user-investment-status-content-style';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';

export const RenderStatusContent = ({
  status,
  handleOpenDeposit,
  t,
  handleUpdateStatus,
  handleOpenWithdraw,
}: {
  status: string;
  handleOpenDeposit: () => void;
  t: any;
  handleUpdateStatus: (value) => void;
  handleOpenWithdraw: () => void;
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
            onClick={handleOpenDeposit}
          >
            {t('deposit_val', { value: '' })}
          </BtnEdit>
        </Fragment>
      );
    case BotTransactionStatus.STOPPED:
      return (
        <Fragment>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={() => handleUpdateStatus(BotTransactionStatus.RUNNING)}
          >
            {t('run_bot')}
          </BtnEdit>
          <BtnEdit
            variant='contained'
            color='warning'
            onClick={handleOpenWithdraw}
          >
            {t('withdraw')}
          </BtnEdit>
        </Fragment>
      );
  }
};
