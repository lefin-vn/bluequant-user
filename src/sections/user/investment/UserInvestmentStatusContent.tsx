import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { Fragment } from 'react';
import {
  BtnEdit,
  BtnRun,
  BtnStop,
} from '../styles/user-investment-status-content-style';
import { Button, Stack } from '@mui/material';

export const RenderStatusContent = ({
  status,
  openInvestMore,
  t,
  onUpdateStatus,
  openViewDetail,
}: {
  status: string;
  openInvestMore: (value) => void;
  t: any;
  onUpdateStatus: (value) => void;
  openViewDetail: (value) => void;
}) => {
  switch (status) {
    case BotTransactionStatus.RUNNING:
      return (
        <Stack direction='row' alignItems='center' width={'100%'}>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={openInvestMore}
            sx={{ minWidth: '105px', height: '35px' }}
            fullWidth
          >
            {t('invest_more')}
          </BtnEdit>
          {/* <Button
            variant='contained'
            onClick={openViewDetail}
            sx={{
              padding: '0px 10px',
              height: '35px',
              minWidth: '105px',
              marginLeft: '5px',
              background: '#f68637db',
              ':hover': {
                background: '#f68637db',
              },
            }}
          >
            {t('view_detail')}
          </Button> */}
        </Stack>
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
