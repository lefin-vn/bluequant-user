'use client';

import { Box, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';

export const TopAuthorToggle = ({ width }: { width?: number }) => {
  const [state, setState] = useState<string | null>('Bot');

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
        aria-label='toggle top - author'
      >
        <AppGrid container>
          <AppGrid xs={6}>
            <ToggleButton value='Bot' aria-label='Bot'>
              Trending
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={6}>
            <ToggleButton value='Alpha' aria-label='Alpha'>
              Top
            </ToggleButton>
          </AppGrid>
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
