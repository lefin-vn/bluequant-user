'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { profilePerformanceData } from '@/data/profile-overview-data';
import { FormatUtil } from '@/utils/format';
import { Box, Divider, Typography } from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslations } from 'next-intl';
import { ReturnDirectionShare } from './ReturnDirection';

export function ProfilePerformanceShare() {
  const t = useTranslations('index');
  const cuPerfomanceData = profilePerformanceData[0];

  return (
    <CardWhiteShadow>
      <Stack
        direction='column'
        divider={<Divider orientation='horizontal' flexItem />}
        spacing={2}
      >
        <Typography variant={'title1Semi' as any}>
          {t('performance')}
        </Typography>
        <Box>
          <AppGrid container>
            <AppGrid xs={6}>
              <Typography variant={'body2' as any}>{t('AUM')}</Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography
                sx={{ textAlign: 'end' }}
              >{`${FormatUtil.formatCurrency(cuPerfomanceData.aum)} USDT`}</Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography variant={'body2' as any}>
                {t('last_monreturns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <ReturnDirectionShare
                percentage={cuPerfomanceData.oneDayReturn}
              />
            </AppGrid>
            <AppGrid xs={6}>
              <Typography variant={'body2' as any}>
                {t('monthly_returns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <ReturnDirectionShare
                percentage={cuPerfomanceData.threeMonthsReturn}
              />
            </AppGrid>
          </AppGrid>
        </Box>
      </Stack>
    </CardWhiteShadow>
  );
}
