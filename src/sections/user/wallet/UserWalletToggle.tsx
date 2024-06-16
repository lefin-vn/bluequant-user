'use client';

import { AppGrid } from '@/components/Grid';
import { Box, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

export const UserWalletToggle = ({ width }: { width?: number }) => {
  const t = useTranslations('index');
  const [state, setState] = useState<string | null>('All');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);
  };

  return (
    <Box sx={{ maxWidth: width || '100%', width: '100%' }}>
      <ToggleButtonGroup
        value={state}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label='toggle bot - alpha'
      >
        <AppGrid container>
          <AppGrid xs={2.4}>
            <ToggleButton value='All' aria-label='All'>
              {t('btn_all')}
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={2.4}>
            <ToggleButton value='Buy' aria-label='Buy'>
              {t('btn_buy')}
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={2.4}>
            <ToggleButton value='Profit' aria-label='Profit'>
              Sell
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={2.4}>
            <ToggleButton value='Invest' aria-label='Invest'>
              {t('btn_invest')}
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={2.4}>
            <ToggleButton value='Withdraw' aria-label='Withdraw'>
              Divest
            </ToggleButton>
          </AppGrid>
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
