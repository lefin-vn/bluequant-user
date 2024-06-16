'use client';

import { AvatarNameFollower } from '@/components/avatar/AvatarNameFollower';
import { TopAuthorData } from '@/data/top-author-data';
import { FormatUtils } from '@/utils/format';
import {
  Hidden,
  Paper,
  SxProps,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  styled,
  tableCellClasses,
  useMediaQuery,
} from '@mui/material';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

const TableHeadTopAuthor = styled(TableHead)(({ theme }) => ({
  [`& .${tableCellClasses.root}.sortAble`]: {
    cursor: 'pointer',
  } as SxProps,

  [`& .${tableCellClasses.root}.active`]: {
    color: '#0033C7',
    fontWeight: 700,
  } as SxProps,
}));

export function TopAuthorTable() {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<string>('botAum');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const changeOrder = (order: string) => () => {
    setOrderBy(orderBy !== order ? order : '');
  };

  const renderClassSortAble = (field) =>
    clsx(orderBy === field && 'active', 'sortAble hv');

  const alginNumber = isSmDown ? 'left' : 'right';

  return (
    <TableContainer
      sx={{ paddingBottom: '24px', borderRadius: '0px 0px 8px 8px' }}
      className='app-table'
      component={Paper}
    >
      <Table sx={{ minWidth: 900 }} aria-label='simple table'>
        <TableHeadTopAuthor>
          <TableRow>
            <Hidden smDown>
              <TableCell align='center'>{t('th_rank')}</TableCell>
            </Hidden>
            <TableCell align='left' sx={{ width: 2 }}>
              {t('th_author')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('bot_aum')}
              onClick={changeOrder('bot_aum')}
            >
              {t('th_bot_aum')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('alpha_aum')}
              onClick={changeOrder('alpha_aum')}
            >
              {t('th_alpha_aum')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('generated_fees')}
              onClick={changeOrder('generated_fees')}
            >
              {t('th_generated_fees')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('since_dob')}
              onClick={changeOrder('since_dob')}
            >
              {t('th_return_since_dob')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('sharpe_since_dob')}
              onClick={changeOrder('sharpe_since_dob')}
            >
              {t('th_sharpe_since_dob')}
            </TableCell>
            {/* <TableCell align={alginNumber}></TableCell> */}
          </TableRow>
        </TableHeadTopAuthor>
        <TableBody>
          {React.Children.toArray(
            TopAuthorData.map((row, index) => (
              <TableRow>
                <Hidden smDown>
                  <TableCell align='center'>{index + 1}</TableCell>
                </Hidden>
                <TableCell component='th' scope='row' sx={{ width: 2 }}>
                  <AvatarNameFollower
                    numOfFollower={row.numOfFollower}
                    title={row.author}
                  />
                </TableCell>
                <TableCell align={alginNumber}>
                  ${FormatUtils.formatCurrency(row.botAum)}
                </TableCell>
                <TableCell align={alginNumber}>
                  ${FormatUtils.formatCurrency(row.alphaAum)}
                </TableCell>
                <TableCell align={alginNumber}>
                  ${FormatUtils.formatCurrency(row.generatedFee)}
                </TableCell>
                <TableCell align={alginNumber}>{row.returnSinceDOB}%</TableCell>
                <TableCell align={alginNumber}>{row.sharpeSinceDOB}%</TableCell>
                {/* <TableCell align={alginNumber}>
                  <AppSvgIcon
                    width={24}
                    height={24}
                    icon={!row.follow ? <HeartBorderSvg /> : <HeartFillSvg />}
                  />
                </TableCell> */}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
