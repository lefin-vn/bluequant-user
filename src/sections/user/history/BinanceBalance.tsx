'use client';
import { CardWhiteShadow } from '@/components/card/Card';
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
import { Fragment, useEffect, useState } from 'react';
import { userAuthRequest } from '../../../request/user.request';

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
  const [balanceUSDT, setBalanceUSDT] = useState<any>();

  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const fetBalance = async () => {
    try {
      const response = await userAuthRequest.getExchangeBinance();
      setBalanceUSDT(response);
    } catch (e: any) {
      console.log(e);
    }
  };
  useEffect(() => {
    fetBalance();
  }, []);

  return (
    <Fragment>
      <CardWhiteShadow height='100%'>
        <Stack gap={1} alignItems='center' p={0.4}>
          <LabelAmount variant={'body' as any} component='span'>
            {t('total_amount')}:
          </LabelAmount>
          <BoxTotal>
            <Typography
              variant={isSmDown ? 'h5' : ('h2' as any)}
              component='span'
            >
              <span style={{ color: '#1976d2' }}>
                {` ${FormatUtil.formatCurrency(Number(balanceUSDT?.free).toFixed(2), 0)} `}
              </span>
              <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
            </Typography>
          </BoxTotal>
        </Stack>
      </CardWhiteShadow>
    </Fragment>
  );
};
