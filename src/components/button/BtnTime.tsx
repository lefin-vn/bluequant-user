'use client';

import { ITime } from '@/interface/time-interface/time-interface';
import {
  Box,
  MenuItem,
  Select,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment, useState } from 'react';
import { AppGrid } from '../Grid';

export const BtnTime = ({
  updateTime,
}: {
  updateTime: (time: ITime) => void;
}) => {
  const [time, setTime] = useState<ITime>(ITime.LAST_MONTH);
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const handleTime = (cTime: ITime) => {
    setTime(cTime);
    updateTime(cTime);
  };

  return (
    <Box justifyContent='flex-end'>
      <AppGrid
        container
        sx={{
          textAlign: 'center',
          cursor: 'pointer',
          width: '100%',
          maxWidth: isSmDown ? '100%' : 300,
          ...(isSmDown && { mt: 2 }),
        }}
      >
        {React.Children.toArray(
          Object.values(ITime).map((cTime, index) => (
            <AppGrid key={index} xs={6}>
              <Box
                sx={
                  time === cTime
                    ? { background: '#EFEFEF', borderRadius: 2, py: 0.5 }
                    : { py: 0.5 }
                }
                onClick={() => handleTime(cTime)}
              >
                <Typography
                  variant={'body2Semi' as any}
                  sx={{ color: '#494E5B' }}
                >
                  {t(`btn_${cTime}`)}
                </Typography>
              </Box>
            </AppGrid>
          ))
        )}
      </AppGrid>
    </Box>
  );
};
