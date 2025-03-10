'use client';

import { AvatarNameFollower } from '@/components/avatar/AvatarNameFollower';
import { QueryListDto } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { ITopAuthorField } from '@/dto/user-dto/user.enum';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import {
  Hidden,
  LinearProgress,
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
import React, { useMemo } from 'react';
import { StickyTableCell } from './StickyTableCell';
import { ValueBalanceCurrency } from '@/common/value-direction/ValueBalanceCurrency';
import { PercentageChangeDisplay } from '@/common/PercentageChangeDisplay';

export const TableHeadTopAuthor = styled(TableHead)(({ theme }) => ({
  [`& .${tableCellClasses.root}.sortAble`]: {
    cursor: 'pointer',
  } as SxProps,

  [`& .${tableCellClasses.root}.active`]: {
    color: '#0033C7',
    fontWeight: 700,
  } as SxProps,
}));

const ContentRankColumn = ({ id }: { id: number }) => {
  switch (id) {
    case 0:
      return <img src={Constants.GoldMedal} alt='Gold Medal' width={24} />;
    case 1:
      return <img src={Constants.SilverMedal} alt='Silver Medal' width={24} />;
    case 2:
      return <img src={Constants.BronzeMedal} alt='Bronze Medal' width={24} />;
    default:
      return <Typography fontWeight={600}>{id + 1}</Typography>;
  }
};

export function TopAuthorTable({
  handleFilter,
}: {
  handleFilter: (data: QueryListDto) => void;
}) {
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const { loadingTopAuthorList, topAuthorList, paramsGetTopAuthorList } =
    useAppSelector(getUserSlice);

  const orderBy = paramsGetTopAuthorList.orderBy;

  const changeOrder = (order: ITopAuthorField) => () => {
    const newOrderBy = orderBy !== order ? order : '';
    handleFilter({
      orderBy: newOrderBy,
    });
  };

  const renderClassSortAble = (field) =>
    clsx(orderBy === field && 'active', 'sortAble hv');

  const alginNumber = isSmDown ? 'left' : 'right';

  const genRank = (index: number) => {
    const page = topAuthorList?.meta.page || 0;
    const limit = topAuthorList?.meta.take || 0;
    const rank = index + page * limit;
    return rank;
  };

  const rankIds =
    useMemo(() => {
      return topAuthorList?.data?.map((_, index) => genRank(index));
    }, [topAuthorList]) || [];

  return (
    <TableContainer
      sx={{ paddingBottom: '24px', borderRadius: '0px 0px 8px 8px' }}
      className='app-table'
      component={Paper}
    >
      {loadingTopAuthorList && <LinearProgress sx={{ marginBottom: 2 }} />}
      <Table sx={{ minWidth: 900 }} aria-label='simple table'>
        <TableHeadTopAuthor>
          <TableRow>
            <Hidden smDown>
              <StickyTableCell left={0} width={60} align='center'>
                {t('rank')}
              </StickyTableCell>
            </Hidden>
            <StickyTableCell
              align='left'
              sx={{ width: '200px' }}
              left={isSmDown ? 0 : 66}
            >
              {t('author')}
            </StickyTableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble(ITopAuthorField.botAum)}
              onClick={changeOrder(ITopAuthorField.botAum)}
            >
              {`${t('bot_aum')}`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble(ITopAuthorField.alphaAum)}
              onClick={changeOrder(ITopAuthorField.alphaAum)}
            >
              {`${t('alpha_aum')}`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble(ITopAuthorField.alphaGeneratedFee)}
              onClick={changeOrder(ITopAuthorField.alphaGeneratedFee)}
            >
              {`${t('alpha_generated_fees')}`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble(
                ITopAuthorField.alphaAnnualizedReturn
              )}
              onClick={changeOrder(ITopAuthorField.alphaAnnualizedReturn)}
            >
              {`${t('alpha_returns')}`}
            </TableCell>
            <TableCell
              align={alginNumber}
              className={renderClassSortAble(
                ITopAuthorField.botAnnualizedReturn
              )}
              onClick={changeOrder(ITopAuthorField.botAnnualizedReturn)}
            >
              {`${t('bot_returns')}`}
            </TableCell>
          </TableRow>
        </TableHeadTopAuthor>
        <TableBody>
          {React.Children.toArray(
            topAuthorList?.data?.map((row, index) => (
              <TableRow>
                <Hidden smDown>
                  <StickyTableCell align='center'>
                    <ContentRankColumn id={rankIds[index] as number} />
                  </StickyTableCell>
                </Hidden>
                <StickyTableCell
                  component='th'
                  scope='row'
                  left={isSmDown ? 0 : 66}
                >
                  <AvatarNameFollower
                    user={row.user as UserDto}
                    rankIndex={rankIds[index]}
                  />
                </StickyTableCell>
                <TableCell align={alginNumber}>
                  <ValueBalanceCurrency
                    value={row.botAum}
                    fontSize={16}
                    className='highlight-number'
                  />
                </TableCell>
                <TableCell align={alginNumber}>
                  <ValueBalanceCurrency
                    value={row.alphaAum}
                    fontSize={16}
                    className='highlight-number'
                  />
                </TableCell>
                <TableCell align={alginNumber}>
                  <ValueBalanceCurrency
                    value={
                      Number(row?.alphaGeneratedFee) >= 0
                        ? row?.alphaGeneratedFee
                        : 0
                    }
                    fontSize={16}
                    className='highlight-number'
                  />
                </TableCell>
                <TableCell align={alginNumber}>
                  <PercentageChangeDisplay
                    variant='title2Semi'
                    percentage={row.alphaAnnualizedReturn}
                    sx={{ fontSize: 16 }}
                  />
                </TableCell>
                <TableCell align={alginNumber}>
                  <PercentageChangeDisplay
                    variant='title2Semi'
                    sx={{ fontSize: 16 }}
                    percentage={row.botAnnualizedReturn}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
