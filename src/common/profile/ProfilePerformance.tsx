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
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';

export function ProfileStatisticShare() {
  const t = useTranslations('index');
  const { statistic } = useAppSelector(getUserSlice);
  const aum = 1;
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
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('alpha_aum')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <CustomTooltip
                title={`${FormatUtil.formatCurrency(statistic?.alphaAum, 0)} USDT`}
              >
                <Typography
                  sx={{ textAlign: 'end', fontWeight: 600, cursor: 'pointer' }}
                  className='ellipsis'
                >
                  {`${FormatUtil.formatCurrency(statistic?.alphaAum, 0)} USDT`}
                </Typography>
              </CustomTooltip>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('bot_aum')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <CustomTooltip
                title={`${FormatUtil.formatCurrency(statistic?.botAum, 0)} USDT`}
              >
                <Typography
                  sx={{ textAlign: 'end', fontWeight: 600, cursor: 'pointer' }}
                  className='ellipsis'
                >
                  {`${FormatUtil.formatCurrency(statistic?.botAum, 0)} USDT`}
                </Typography>
              </CustomTooltip>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('alpha_generated_fess')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <CustomTooltip
                title={`${FormatUtil.formatCurrency(statistic?.alphaGeneratedFee, 0)} USDT`}
              >
                <Typography
                  sx={{ textAlign: 'end', fontWeight: 600, cursor: 'pointer' }}
                  className='ellipsis'
                >
                  {`${FormatUtil.formatCurrency(statistic?.alphaGeneratedFee, 0)} USDT`}
                </Typography>
              </CustomTooltip>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('last_month_returns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <Typography sx={{ textAlign: 'end', fontWeight: 600 }}>
                {`${FormatUtil.formatPercentage(statistic?.rOneMonth) || 0}%`}
              </Typography>
            </AppGrid>

            <AppGrid xs={6}>
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('alpha_returns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <Typography sx={{ textAlign: 'end', fontWeight: 600 }}>
                {`${FormatUtil.formatPercentage(statistic?.alphaAnnualizedReturn) || 0}%`}
              </Typography>
            </AppGrid>
            <AppGrid xs={6}>
              <Typography
                sx={{ color: '#6F767E' }}
                variant={'body1Medium' as any}
                fontSize={15}
              >
                {t('bot_returns')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              <Typography sx={{ textAlign: 'end', fontWeight: 600 }}>
                {`${FormatUtil.formatPercentage(statistic?.botAnnualizedReturn) || 0}%`}
              </Typography>
            </AppGrid>
          </AppGrid>
        </Box>
      </Stack>
    </CardWhiteShadow>
  );
}
