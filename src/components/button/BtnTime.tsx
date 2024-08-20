'use client';

import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppGrid } from '../Grid';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { AppToggle } from '../toggle/AppToggle';

export const BtnTime = ({
  updateTime,
  isHiddenSinceDOB,
}: {
  updateTime: (time: ITime) => void;
  isHiddenSinceDOB?: boolean;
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
    <Box justifyContent='flex-end' display={'flex'}>
      <AppToggle
        width={isHiddenSinceDOB ? 150 : 300}
        onChange={handleTime}
        defaultValue={ITime.LAST_MONTH}
        data={{
          ariaLabel: 'PNL chart time toggle',
          options: [
            { value: ITime.LAST_MONTH, label: t(ITime.LAST_MONTH) },
            {
              value: ITime.SINCE_DOB,
              label: t(ITime.SINCE_DOB),
              disabled: isHiddenSinceDOB,
            },
          ],
        }}
      />
    </Box>
  );
};
