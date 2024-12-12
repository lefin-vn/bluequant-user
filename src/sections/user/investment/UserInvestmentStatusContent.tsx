import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { Fragment } from 'react';
import {
  BtnEdit,
  BtnRun,
  BtnStop,
} from '../styles/user-investment-status-content-style';

export const RenderStatusContent = ({
  status,
  openInvestMore,
  t,
  onUpdateStatus,
}: {
  status: string;
  openInvestMore: (value) => void;
  t: any;
  onUpdateStatus: (value) => void;
}) => {
  switch (status) {
    case BotTransactionStatus.RUNNING:
      return (
        <Fragment>
          <BtnStop
            variant='contained'
            onClick={() => onUpdateStatus(BotTransactionStatus.STOPPED)}
            fullWidth
          >
            {t('stop')}
          </BtnStop>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={openInvestMore}
            fullWidth
          >
            {t('invest_more')}
          </BtnEdit>
        </Fragment>
      );
    case BotTransactionStatus.STOPPED:
      return (
        <Fragment>
          <BtnRun
            variant='contained'
            onClick={() => onUpdateStatus(BotTransactionStatus.RUNNING)}
            sx={{
              width: '50%',
            }}
          >
            {t('run_bot')}
          </BtnRun>
        </Fragment>
      );
  }
};
