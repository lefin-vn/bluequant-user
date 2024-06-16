import { Fragment } from 'react';
import {
  Hidden,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  useMediaQuery,
  styled,
  Chip,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { FormatUtils } from '@/utils/format';
import { IThemeCustom } from '../../theme/theme';
import { ListWalletData } from '@/data/my-page-wallet-data';
import { ChipWalletStatus } from '@/components/chip/ChipWalletStatus';
import { EmptyData } from '@/components/EmptyData';

const TitleTableCell = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
}));

const TitleAmount = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
}));

const ChipStatus = styled(ChipWalletStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

export function UserWalletTable() {
  const t = useTranslations('index');

  return (
    <Fragment>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {ListWalletData && ListWalletData?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('th_date')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('th_type')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '30%' }}>
                    {t('th_bot_alpha_name')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('th_status')}{' '}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('btn_amount')}
                  </TitleTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {React.Children.toArray(
                  ListWalletData.map((row, index) => (
                    <TableRow>
                      <TableCell>{row.date}</TableCell>
                      <TableCell>{row.type}</TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>
                        <ChipStatus label={row.status} className={row.status} />
                      </TableCell>
                      <TitleAmount>
                        <Typography
                          variant={'body2Semi' as any}
                          color={row.amount < 0 ? '#D2311B' : '#0F8A6F'}
                        >
                          {row.amount < 0
                            ? `- (USDT) ${Math.abs(row.amount)}`
                            : `+ (USDT) ${Math.abs(row.amount)}`}
                        </Typography>
                      </TitleAmount>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </>
          ) : (
            <EmptyData />
          )}
        </Table>
      </TableContainer>
    </Fragment>
  );
}
