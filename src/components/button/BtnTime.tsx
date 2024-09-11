'use client';

import { ITime } from '@/dto/storage-dto/storage.enum';
import { Box, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AppToggle } from '../toggle/AppToggle';

type BtnTimeProps = {
  updateTime: (time: ITime) => void;
  isShowSinceDOB?: boolean;
  isShowSinceTrading?: boolean;
  width?: number;
  isShowAll?: boolean;
  isShowOneYear?: boolean;
  isShowOneWeek?: boolean;
  defaultValue?: ITime;
};

export const BtnTime = ({
  updateTime,
  isShowSinceDOB = false,
  isShowSinceTrading = false,
  isShowOneWeek = false,
  isShowOneYear = false,
  isShowAll = false,
  width = 300,
  defaultValue,
}: BtnTimeProps) => {
  const [time, setTime] = useState<ITime>(defaultValue || ITime.ONE_MONTH);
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
        width={width}
        onChange={handleTime}
        defaultValue={time}
        sx={{
          marginTop: isSmDown ? 2 : 0,
        }}
        data={{
          ariaLabel: 'PNL chart time toggle',
          options: [
            {
              value: ITime.ONE_WEEK,
              label: isSmDown ? '1w' : t(ITime.ONE_WEEK),
              disabled: !isShowOneWeek,
            },
            {
              value: ITime.ONE_MONTH,
              label: isSmDown ? '1m' : t(ITime.ONE_MONTH),
            },
            {
              value: ITime.ONE_YEAR,
              label: isSmDown ? '1y' : t(ITime.ONE_YEAR),
              disabled: !isShowOneYear,
            },

            {
              value: ITime.SINCE_DOB,
              label: isSmDown ? 'Dob' : t(ITime.SINCE_DOB),
              disabled: !isShowSinceDOB,
            },
            {
              value: ITime.ALL,
              label: t(ITime.ALL),
              disabled: !isShowAll,
            },
            {
              value: ITime.SINCE_TRADING,
              label: isSmDown ? 'std' : t(ITime.SINCE_TRADING),
              disabled: !isShowSinceTrading,
            },
          ],
        }}
      />
    </Box>
  );
};
