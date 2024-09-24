'use client';

import { Box, SxProps, ToggleButtonGroup } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';
import { ITime } from '@/dto/storage-dto/storage.enum';

export const RangeTimeToggle = ({
  width,
  lastMonth = false,
  sinceDob = false,
  totalSelect,
  sx,
  value,
  onChange,
}: {
  width?: number;
  lastMonth?: boolean;
  sinceDob?: boolean;
  totalSelect: number;
  sx?: SxProps;
  value: ITime;
  onChange: (value: ITime) => void;
}) => {
  const t = useTranslations('index');

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    onChange(newAlignment as ITime);
  };

  return (
    <Box sx={{ maxWidth: width || '100%', width: '100%', ...sx }}>
      <ToggleButtonGroup
        value={value}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label='toggle bot - alpha'
      >
        <AppGrid container>
          {lastMonth && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value={ITime.ONE_MONTH} aria-label='1'>
                {t('last_month')}
              </ToggleButton>
            </AppGrid>
          )}
          {sinceDob && (
            <AppGrid xs={12 / totalSelect}>
              <ToggleButton value={ITime.SINCE_DOB} aria-label='2'>
                {t('since_dob')}
              </ToggleButton>
            </AppGrid>
          )}
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
