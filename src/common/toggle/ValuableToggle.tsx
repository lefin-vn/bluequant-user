'use client';

import { Box, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';

export const ValuableToggle = ({
  width,
  setStateToggle,
}: {
  width?: number;
  setStateToggle: (state) => void;
}) => {
  const t = useTranslations('index');
  const [state, setState] = useState<string | null>(
    GetAlphaPStatisticsSort.topPrice
  );

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment);
    setStateToggle(newAlignment);
  };

  return (
    <Box sx={{ maxWidth: width || '100%', width: '100%' }}>
      <ToggleButtonGroup
        value={state}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label='toggle valuable toggle'
      >
        <AppGrid container>
          <AppGrid xs={6}>
            <ToggleButton
              value={GetAlphaPStatisticsSort.topPrice}
              aria-label='price'
            >
              {t('btn_price')}
            </ToggleButton>
          </AppGrid>
          <AppGrid xs={6}>
            <ToggleButton
              value={GetAlphaPStatisticsSort.topGeneratedFee}
              aria-label='fee'
            >
              {t('btn_fee')}
            </ToggleButton>
          </AppGrid>
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
