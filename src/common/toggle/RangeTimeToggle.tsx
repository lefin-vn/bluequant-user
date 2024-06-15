'use client';

import { Box, SxProps, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';

export const RangeTimeToggle = ({
  width,
  lastMonth = false,
  sinceDob = false,
  totalSelect,
  sx,
}: {
  width?: number;
  lastMonth?: boolean;
  sinceDob?: boolean;
  totalSelect: number;
  sx?: SxProps;
}) => {
  const t = useTranslations('index');
  const [state, setState] = useState<string | null>('1');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);
  };

  return (
    <Box sx={{ maxWidth: width || '100%', width: '100%', ...sx }}>
      <ToggleButtonGroup
        value={state}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label='toggle bot - alpha'
      >
        <AppGrid container>
          {lastMonth && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='1' aria-label='1'>
                {t('btn_last_month')}
              </ToggleButton>
            </AppGrid>
          )}
          {sinceDob && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value='2' aria-label='2'>
                {t('btn_since_dob')}
              </ToggleButton>
            </AppGrid>
          )}
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
