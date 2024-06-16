'use client';
import { dataHistory } from '@/data/alpha-detail-data';
import { FormatUtils } from '@/utils/format';
import {
  Button,
  Paper,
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
import React, { useState } from 'react';
import { CardWhiteShadow } from '@/components/Card';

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

export const AlphaDetailHistory = () => {
  const t = useTranslations('index');
  return (
    <CardWhiteShadow sx={{ padding: 2 }} mt={2}>
      <Typography variant={'body' as any}>
        {t('label_alpha_history')}
      </Typography>
      <TableMain className='app-table' component={Paper}>
        <Table aria-label='simple table'>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow>
              <TableCell width={'40%'}>{t('label_buyer_name')}</TableCell>
              <TableCell>{`${t('label_amount')} (USDT)`}</TableCell>
              <TableCell>{t('btn_date')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {React.Children.toArray(
              dataHistory.map((row, index) => (
                <TableRow className={index === 0 ? 'first-child' : ''}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{FormatUtils.formatCurrency(row.AUM)}</TableCell>
                  <TableCell>{`${row.Usage}`}</TableCell>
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
