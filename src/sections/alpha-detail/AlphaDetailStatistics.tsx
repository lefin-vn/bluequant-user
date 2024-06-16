'use client';

import { CardWhiteShadow } from '@/components/Card';
import { CardDarkGrey } from '@/components/Card';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import {
  Box,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext, useState } from 'react';

const showedAStats: SxProps = {
  background: '#FFFFFF',
  borderRadius: 2,
  py: 0.5,
};

const unShowedAStats: SxProps = {
  py: 0.5,
};

export enum StatisticRange {
  ONE_WEEK,
  ONE_MONTH,
  THREE_MONTHS,
  ONE_YEAR,
}

export interface StatisticsDto {
  return?: number;
  sharpe?: number;
  turnover?: number;
  dd?: number;
  sinceDOB?: number;
}

export function AlphaDetailStatistics() {
  const { alpha } = useContext(ServerSideContext);
  const alphaPerformance = alpha?.alphaPerformance;

  const t = useTranslations('index');

  const [rangeStats, setRangeStats] = useState<StatisticRange>(
    StatisticRange.ONE_WEEK
  );

  const alphaPerformanceByRange: Record<StatisticRange, StatisticsDto> = {
    [StatisticRange.ONE_WEEK]: {
      return: alphaPerformance?.rOneWeek,
      sharpe: alphaPerformance?.sOneWeek,
      turnover: alphaPerformance?.tOneWeek,
      dd: alphaPerformance?.ddOneWeek,
      sinceDOB: 12,
    },
    [StatisticRange.ONE_MONTH]: {
      return: alphaPerformance?.rOneMonth,
      sharpe: alphaPerformance?.sOneMonth,
      turnover: alphaPerformance?.tOneMonth,
      dd: alphaPerformance?.ddOneMonth,
      sinceDOB: 12,
    },
    [StatisticRange.THREE_MONTHS]: {
      return: alphaPerformance?.rThreeMonths,
      sharpe: alphaPerformance?.sThreeMonths,
      turnover: alphaPerformance?.tThreeMonths,
      dd: alphaPerformance?.ddThreeMonths,
      sinceDOB: 12,
    },
    [StatisticRange.ONE_YEAR]: {
      return: alphaPerformance?.rOneYear,
      sharpe: alphaPerformance?.sOneYear,
      turnover: alphaPerformance?.tOneYear,
      dd: alphaPerformance?.ddOneYear,
      sinceDOB: 12,
    },
  };

  const getSxShowStats = (range: StatisticRange) =>
    rangeStats === range ? showedAStats : unShowedAStats;

  return (
    <CardWhiteShadow mt={2} padding={2}>
      <CardDarkGrey sx={{ borderRadius: 3 }}>
        {/* TODO  */}
        {/* <ToggleButtons /> */}
        <AppGrid
          container
          rowSpacing={1}
          sx={{ textAlign: 'center', cursor: 'pointer' }}
        >
          <AppGrid xs={3} sx={{ pl: 0.5 }}>
            <Box
              sx={getSxShowStats(StatisticRange.ONE_WEEK)}
              onClick={() => setRangeStats(StatisticRange.ONE_WEEK)}
            >
              <Typography variant={'body2Semi' as any}>
                {t('button_one_week')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={3}>
            <Box
              sx={getSxShowStats(StatisticRange.ONE_MONTH)}
              onClick={() => setRangeStats(StatisticRange.ONE_MONTH)}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                {t('button_one_month')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={3}>
            <Box
              sx={getSxShowStats(StatisticRange.THREE_MONTHS)}
              onClick={() => setRangeStats(StatisticRange.THREE_MONTHS)}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                {t('button_three_months')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={3} sx={{ pr: 0.5 }}>
            <Box
              sx={getSxShowStats(StatisticRange.ONE_YEAR)}
              onClick={() => {
                setRangeStats(StatisticRange.ONE_YEAR);
              }}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                {t('button_one_year')}
              </Typography>
            </Box>
          </AppGrid>
        </AppGrid>
      </CardDarkGrey>
      <AppGrid container sx={{ mt: 3 }} spacing={1}>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('label_returns')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography
            sx={{ textAlign: 'end' }}
          >{`${alphaPerformanceByRange[rangeStats].return}%`}</Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('label_sharpe')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography
            sx={{ textAlign: 'end' }}
          >{`${alphaPerformanceByRange[rangeStats].sharpe}%`}</Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('label_turnover')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography
            sx={{ textAlign: 'end' }}
          >{`${alphaPerformanceByRange[rangeStats].turnover}%`}</Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('label_dd')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography
            sx={{ textAlign: 'end' }}
          >{`${alphaPerformanceByRange[rangeStats].dd}%`}</Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('label_since_dob')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography
            sx={{ textAlign: 'end' }}
          >{`${alphaPerformanceByRange[rangeStats].sinceDOB}%`}</Typography>
        </AppGrid>
      </AppGrid>
    </CardWhiteShadow>
  );
}
