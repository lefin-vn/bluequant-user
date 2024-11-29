'use client';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { IThemeCustom } from '@/sections/theme/theme';
import { FormatUtil } from '@/utils/format';
import {
  Box,
  Stack,
  styled,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment, useEffect } from 'react';

const LabelAmount = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const BoxTotal = styled(Box)(({ theme }) => ({
  gap: '12px',
  display: 'flex',
  marginX: '12px',
  alignSelf: 'center',
  alignItems: 'center',
}));

export const BinanceBalance = () => {
  const { usdtExchange } = useAppSelector(getWalletSlice);
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getUsdtExchangeStart());
  }, []);

  return (
    <Fragment>
      <CardWhiteShadow height='100%'>
        <Stack gap={1} alignItems='center' p={0.4}>
          <LabelAmount variant={'body' as any} component='span'>
            {t('total_balance')}:
          </LabelAmount>
          <BoxTotal>
            <Typography
              variant={isSmDown ? 'h5' : ('h4' as any)}
              component='span'
            >
              <span style={{ color: 'rgb(25, 118, 210)' }}>
                {` ${FormatUtil.formatCurrency(usdtExchange?.free, 0)} `}
              </span>
              <span style={{ color: 'rgb(69,100,132)', fontSize: '22px' }}>
                USDT
              </span>
            </Typography>
          </BoxTotal>
        </Stack>
        <Stack sx={{ lineHeight: '32px' }} alignItems='center'>
          <LabelAmount
            variant={'body' as any}
            component='span'
            sx={{ marginRight: '8px' }}
          >
            {t('total_pnl')}:
          </LabelAmount>
          <Stack>
            <Typography
              sx={{
                cursor: 'pointer',
                fontSize: '20px',
                color: 'green',
                fontWeight: 600,
              }}
            >
              {`+ ${FormatUtil.formatCurrency(18000, 0)} `}
            </Typography>

            <span
              style={{
                color: 'rgb(69,100,132)',
                fontSize: '14px',
                marginLeft: '5px',
              }}
            >
              {`USDT (60%)`}
            </span>
          </Stack>
        </Stack>
      </CardWhiteShadow>
    </Fragment>
  );
};
