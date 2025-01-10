'use client';

import { PercentageChangeDisplay } from '@/common/PercentageChangeDisplay';
import { CardDarkGrey, CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { Box, SxProps, Typography } from '@mui/material';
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
  ONE_WEEK = 'OneWeek',
  ONE_MONTH = 'OneMonth',
  THREE_MONTHS = 'ThreeMonths',
  ONE_YEAR = 'OneYear',
  SINCE_DOB = 'SinceDOB',
  ALL = 'All',
}

export interface StatisticsDto {
  return?: number;
  sharpe?: number;
  turnover?: number;
  dd?: number;
  sinceDOB?: number;
}

export function BotDetailStats() {
  const t = useTranslations('index');
  const { bot } = useContext(ServerSideContext);
  const botStatistic = bot?.botStatistic;

  const [rangeStats, setRangeStats] = useState<StatisticRange>(
    StatisticRange.ONE_WEEK
  );

  const getSxShowStats = (range: StatisticRange) =>
    rangeStats === range ? showedAStats : unShowedAStats;

  return (
    <CardWhiteShadow sx={{ padding: 2 }}>
      <CardDarkGrey sx={{ borderRadius: 3 }}>
        {/* TODO  */}
        {/* <ToggleButtons /> */}
        <AppGrid
          container
          rowSpacing={1}
          sx={{ textAlign: 'center', cursor: 'pointer' }}
        >
          <AppGrid xs={2} sx={{ pl: 0.5 }}>
            <Box
              sx={getSxShowStats(StatisticRange.ONE_WEEK)}
              onClick={() => setRangeStats(StatisticRange.ONE_WEEK)}
            >
              <Typography variant={'body2Semi' as any}>{t('1w')}</Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={2}>
            <Box
              sx={getSxShowStats(StatisticRange.ONE_MONTH)}
              onClick={() => setRangeStats(StatisticRange.ONE_MONTH)}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                {t('1m')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={2}>
            <Box
              sx={getSxShowStats(StatisticRange.THREE_MONTHS)}
              onClick={() => setRangeStats(StatisticRange.THREE_MONTHS)}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                {t('3m')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={2} sx={{ pr: 0.5 }}>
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
                {t('1y')}
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={2} sx={{ pr: 0.5 }}>
            <Box
              sx={getSxShowStats(StatisticRange.SINCE_DOB)}
              onClick={() => {
                setRangeStats(StatisticRange.SINCE_DOB);
              }}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                DOB
              </Typography>
            </Box>
          </AppGrid>
          <AppGrid xs={2} sx={{ pr: 0.5 }}>
            <Box
              sx={getSxShowStats(StatisticRange.ALL)}
              onClick={() => {
                setRangeStats(StatisticRange.ALL);
              }}
            >
              <Typography
                variant={'body2Semi' as any}
                sx={{ color: '#494E5B' }}
              >
                All
              </Typography>
            </Box>
          </AppGrid>
        </AppGrid>
      </CardDarkGrey>
      <AppGrid container sx={{ mt: 3 }}>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('returns')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ textAlign: 'end' }}>
            <PercentageChangeDisplay
              variant='h7'
              percentage={(botStatistic && botStatistic[`r${rangeStats}`]) || 0}
            />
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('sharpe')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ textAlign: 'end' }}>
            <PercentageChangeDisplay
              variant='h7'
              percentage={(botStatistic && botStatistic[`s${rangeStats}`]) || 0}
            />
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('turnover')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ textAlign: 'end' }}>
            <PercentageChangeDisplay
              variant='h7'
              percentage={(botStatistic && botStatistic[`t${rangeStats}`]) || 0}
            />
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ color: '#6F767E' }} variant={'body1Medium' as any}>
            {t('dd')}
          </Typography>
        </AppGrid>
        <AppGrid xs={6}>
          <Typography sx={{ textAlign: 'end' }}>
            <PercentageChangeDisplay
              variant='h7'
              percentage={
                (botStatistic && botStatistic[`dd${rangeStats}`]) || 0
              }
            />
          </Typography>
        </AppGrid>
      </AppGrid>
    </CardWhiteShadow>
  );
}
