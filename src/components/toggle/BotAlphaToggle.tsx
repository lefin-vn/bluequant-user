'use client';

import { Box, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';

export const BotAlphaToggle = ({
  width,
  setStateToggle,
}: {
  width?: number;
  setStateToggle: (state) => void;
}) => {
  const t = useTranslations('index');
  const [state, setState] = useState<string | null>('bot');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);
    setStateToggle(newAlignment || state);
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
          <AppGrid xs={6}>
            <ToggleButton value='bot' aria-label='Bot'>
              {t('btn_bot')}
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={6}>
            <ToggleButton value='alpha-list' aria-label='Alpha'>
              {t('btn_alpha')}
            </ToggleButton>
          </AppGrid>
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
