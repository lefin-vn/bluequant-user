'use client';

import { AppGrid } from '@/components/Grid';
import { CardWhiteShadow } from '@/components/card/Card';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import { Box, Divider, Typography } from '@mui/material';
import { Stack } from '@mui/system';
import { useTranslations } from 'next-intl';
import { ReturnDirectionShare } from './ReturnDirection';

export function ProfilePerformanceShare() {
  const t = useTranslations('index');
  const { statistic } = useAppSelector(getUserSlice);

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
              >{`${(FormatUtil.formatCurrency(statistic?.currentAum || 0), 0)} USDT`}</Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography variant={'body2' as any}>
                {t('last_monreturns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <ReturnDirectionShare percentage={statistic?.rOneMonth || 0} />
            </AppGrid>
            <AppGrid xs={6}>
              <Typography variant={'body2' as any}>
                {t('monthly_returns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <ReturnDirectionShare percentage={statistic?.rThreeMonth || 0} />
            </AppGrid>
          </AppGrid>
        </Box>
      </Stack>
    </CardWhiteShadow>
  );
}
