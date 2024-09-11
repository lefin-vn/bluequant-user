'use client';

import { AvatarNameFollower } from '@/components/avatar/AvatarNameFollower';
import { useFetchTopAuthor } from '@/hooks/fetch/use-top-author';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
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
  Typography,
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
const ContentRankColumn = ({ id }: { id: number }) => {
  const { idTop3AuthorArray } = useAppSelector(getUserSlice);
  const top3Authors = idTop3AuthorArray ?? [];

  switch (id) {
    case top3Authors[0]:
      return <img src={Constants.GoldMedal} alt='Gold Medal' width={24} />;
    case top3Authors[1]:
      return <img src={Constants.SilverMedal} alt='Silver Medal' width={24} />;
    case top3Authors[2]:
      return <img src={Constants.BronzeMedal} alt='Bronze Medal' width={24} />;
    default:
      return <Typography fontWeight={600}>{id + 1}</Typography>;
  }
};

export function TopAuthorTable() {
  const t = useTranslations('index');
  const [orderBy, setOrderBy] = useState<string>('botAum');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { handleFilter, handleChangePage } = useFetchTopAuthor({});
  const { topAuthorList } = useAppSelector(getUserSlice);
  const changeOrder = (order: string) => () => {
    setOrderBy(orderBy !== order ? order : '');
  };

  const renderClassSortAble = (field) =>
    clsx(orderBy === field && 'active', 'sortAble hv');

  const alginNumber = isSmDown ? 'left' : 'right';
  function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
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
              <TableCell align='center' sx={{ padding: 0 }}>
                {t('rank')}
              </TableCell>
            </Hidden>
            <TableCell align='left' sx={{ width: '200px' }}>
              {t('author')}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('bot_aum')}
              // onClick={changeOrder('bot_aum')}
            >
              {`${t('bot_aum')}($)`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('alpha_aum')}
              // onClick={changeOrder('alpha_aum')}
            >
              {`${t('alpha_aum')}($)`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('generated_fees')}
              // onClick={changeOrder('generated_fees')}
            >
              {`${t('generated_fees')}($)`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('since_dob')}
              // onClick={changeOrder('since_dob')}
              sx={{ width: '120px' }}
            >
              {`${t('returns')}(%)`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble('sharpe_since_dob')}
              sx={{ width: '120px' }}

              // onClick={changeOrder('sharpe_since_dob')}
            >
              {`${t('sharpe')}(%)`}
            </TableCell>
          </TableRow>
        </TableHeadTopAuthor>
        <TableBody>
          {React.Children.toArray(
            topAuthorList?.data?.map((row, index) => (
              <TableRow>
                <Hidden smDown>
                  <TableCell align='center'>
                    <ContentRankColumn id={row?.id as number} />
                  </TableCell>
                </Hidden>
                <TableCell component='th' scope='row' sx={{ width: 2 }}>
                  <AvatarNameFollower user={row} />
                </TableCell>
                <TableCell align={alginNumber}>
                  <Typography>
                    {FormatUtil.formatNumberWithLimit(
                      FormatUtil.formatCurrency(getRandomNumber(1, 9000000)),
                      9
                    )}
                  </Typography>
                </TableCell>
                <TableCell align={alginNumber}>
                  <Typography>
                    {FormatUtil.formatNumberWithLimit(
                      FormatUtil.formatCurrency(getRandomNumber(1, 99999)),
                      7
                    )}
                  </Typography>
                </TableCell>
                <TableCell align={alginNumber}>
                  <Typography>
                    {FormatUtil.formatNumberWithLimit(
                      FormatUtil.formatCurrency(getRandomNumber(1, 9999)),
                      6
                    )}
                  </Typography>
                </TableCell>
                <TableCell align={alginNumber}>
                  <Typography fontSize={14}>
                    {getRandomNumber(1, 100)}
                  </Typography>
                </TableCell>
                <TableCell align={alginNumber}>
                  <Typography fontSize={14}>
                    {getRandomNumber(1, 100)}
                  </Typography>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
