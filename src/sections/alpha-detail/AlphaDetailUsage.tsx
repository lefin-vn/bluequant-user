'use client';

import { CardWhiteShadow } from '@/components/Card';
import { SwapArrow } from '@/components/svgs/SwapArrow';
import { dataUsage } from '@/data/alpha-detail-data';
import { FormatUtils } from '@/utils/format';
import {
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

const TableMain = styled(TableContainer)(({ theme }) => ({
  '& th': {
    padding: '16px 5px',
    fontSize: '12px !important',
    lineHeight: '16px !important',
  },
  '& td': {
    padding: '4px 5px !important',
  },
  '& .first-child td': {
    paddingTop: '16px !important',
  },
})) as typeof Typography;

export const AlphaDetailUsage = () => {
  const t = useTranslations('index');
  return (
    <CardWhiteShadow sx={{ padding: 2 }}>
      <Typography variant={'body' as any}>{t('label_alpha_usage')}</Typography>
      <TableMain className='app-table' component={Paper}>
        <Table aria-label='simple table'>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow>
              <TableCell width={'40%'}>{t('label_name')}</TableCell>
              <TableCell>
                <Stack>
                  <Typography variant={'sub' as any} component='span'>
                    {`AUM (USDT)`}
                  </Typography>
                  <SwapArrow />
                </Stack>
              </TableCell>
              <TableCell>{t('label_usage')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {React.Children.toArray(
              dataUsage.map((row, index) => (
                <TableRow className={index === 0 ? 'first-child' : ''}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{FormatUtils.formatCurrency(row.AUM)}</TableCell>
                  <TableCell>{`${row.Usage}%`}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableMain>
      <Button
        fullWidth
        variant='outlined'
        color='inherit'
        sx={{ marginTop: 2 }}
      >
        {t('btn_seeall')}
      </Button>
    </CardWhiteShadow>
  );
};
