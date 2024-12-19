'use client';

import { Box, SxProps, ToggleButtonGroup, useTheme } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import React, { useEffect, useState } from 'react';
import { AppGrid } from '../Grid';

export type AppToggleData = {
  defaultValue?: any;
  ariaLabel: string;
  options: {
    value: any;
    label: string;
    disabled?: boolean;
  }[];
};

export const AppToggle = ({
  width,
  onChange,
  defaultValue,
  data,
  sx,
}: {
  width?: number;
  onChange?: (state) => void;
  defaultValue?: any;
  data: AppToggleData;
  sx?: SxProps;
}) => {
  const theme = useTheme();
  const [state, setState] = useState<string | null>(
    defaultValue || data.defaultValue
  );

  const handleChangeState = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null
  ) => {
    setState(newAlignment || state);
    !!onChange && onChange(newAlignment || state);
  };

  useEffect(() => {
    setState(defaultValue || data.defaultValue);
  }, [defaultValue, data.defaultValue]);

  const countItem =
    data?.options?.filter((item) => !item.disabled).length || 12;

  return (
    <Box
      sx={{
        maxWidth: width || '100%',
        width: '100%',
        [`${theme.breakpoints.down('sm')}`]: {
          maxWidth: '100%',
        },
        ...sx,
      }}
    >
      <ToggleButtonGroup
        value={state}
        className='app-toggle'
        exclusive
        onChange={handleChangeState}
        aria-label={data.ariaLabel}
      >
        <AppGrid container>
          {data.options.map((item, index) =>
            item.disabled ? null : (
              <AppGrid key={index} xs={12 / (countItem || 12)}>
                <ToggleButton value={item.value} aria-label={item.value}>
                  {item.label}
                </ToggleButton>
              </AppGrid>
            )
          )}
        </AppGrid>
      </ToggleButtonGroup>
    </Box>
  );
};
