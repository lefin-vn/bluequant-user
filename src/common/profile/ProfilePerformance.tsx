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
import { PercentageChangeDisplay } from '../PercentageChangeDisplay';
import { AmountChangeDisplay } from '../AmountChangeDisplay';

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
                {t('alpha_generated_fees')}
              </Typography>
            </AppGrid>
            <AppGrid xs={6} textAlign='end'>
              {!statistic?.alphaGeneratedFee ||
              statistic?.alphaGeneratedFee <= 0 ? (
                <Typography
                  sx={{ textAlign: 'end', fontWeight: 600, cursor: 'pointer' }}
                  className='ellipsis'
                >
                  0 USDT
                </Typography>
              ) : (
                <CustomTooltip
                  title={`${FormatUtil.formatCurrency(statistic?.alphaGeneratedFee, 0)} USDT`}
                >
                  <Typography
                    sx={{
                      textAlign: 'end',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                    className='ellipsis'
                  >
                    <AmountChangeDisplay
                      amount={statistic?.alphaGeneratedFee as number}
                      variant='h7'
                    />
                  </Typography>
                </CustomTooltip>
              )}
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
              <PercentageChangeDisplay
                percentage={statistic?.alphaAnnualizedReturn as number}
                variant='h7'
              />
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
              <PercentageChangeDisplay
                percentage={statistic?.botAnnualizedReturn as number}
                variant='h7'
              />
            </AppGrid>
          </AppGrid>
        </Box>
      </Stack>
    </CardWhiteShadow>
  );
}
