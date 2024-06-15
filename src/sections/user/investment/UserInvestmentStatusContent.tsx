import { Button, Stack, styled } from '@mui/material';
import { IThemeCustom } from '../../theme/theme';

import { Fragment } from 'react';
import {
  BtnEdit,
  BtnStop,
} from '../styles/user-investment-status-content-style';

export const RenderStatusContent = ({
  status,
  handleOpenEditCapital,
  t,
}: {
  status: string;
  handleOpenEditCapital: () => void;
  t: any;
}) => {
  switch (status) {
    case 'Running':
      return (
        <Fragment>
          <BtnStop variant='contained'>{t('btn_stop')}</BtnStop>
          <BtnEdit
            className='custom'
            variant='contained'
            onClick={handleOpenEditCapital}
          >
            {t('btn_edit_capital')}
          </BtnEdit>
        </Fragment>
      );
    case 'Stoped':
      return (
        <Fragment>
          <BtnEdit className='custom' variant='contained'>
            {t('btn_run_bot')}
          </BtnEdit>
        </Fragment>
      );
  }
};
