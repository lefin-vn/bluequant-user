import { UserAddress } from '@/common/user/UserAddress';
import { EmptyData } from '@/components/EmptyData';
import { AppPagination } from '@/components/Pagination';
import {
  ChipNetworkTxStatus,
  ChipTransactionTableType,
} from '@/components/chip/AppChip';
import { StickyTableCell } from '@/components/table/StickyTableCell';
import { NetworkTxStatus } from '@/dto/transaction-dto/transaction.enum';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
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
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { AmountTx } from '../alpha/AmountTx';
import { BtnEdit } from '../styles/user-investment-status-content-style';

const TitleTableCell = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
}));

const TitleAmount = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
}));

const ChipStatus = styled(ChipNetworkTxStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

const urlTransactionHash = `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/tx/`;

export function UserWalletTable({ userId }) {
  const { transactions } = useAppSelector(getTransactionSlice);
  const t = useTranslations('index');
  const { handleChangePage } = useFetchTransaction({ userId });
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <Fragment>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {transactions.data && transactions.data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <Hidden smDown>
                    <StickyTableCell sx={{ textAlign: 'center' }}>
                      {`ID`}
                    </StickyTableCell>
                  </Hidden>
                  <StickyTableCell left={isSmDown ? 0 : 55}>
                    {t('transaction_hash')}
                  </StickyTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('type')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('date')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('to')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>{t('fee')}(ETH)</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell
                    sx={{}}
                  >{`${t('amount')} (USDT)`}</TitleTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {React.Children.toArray(
                  transactions?.data?.map((row, index) => {
                    const filterType = HelperUtil.generateFilterType(
                      row,
                      userId
                    );

                    const toAddress = HelperUtil.getToAddress(row, userId);

                    return (
                      <TableRow>
                        <Hidden smDown>
                          <StickyTableCell sx={{ textAlign: 'center' }}>
                            {row.id}
                          </StickyTableCell>
                        </Hidden>
                        <StickyTableCell left={isSmDown ? 0 : 55}>
                          <Stack spacing={1} alignItems='center'>
                            <UserAddress
                              evmAddress={
                                row?.networkTransaction?.txHash as string
                              }
                              url={`${urlTransactionHash}${row.networkTransaction?.txHash}`}
                              showTooltip
                            />
                            {row.networkTransaction?.status ===
                              NetworkTxStatus.PENDING && (
                              <BtnEdit
                                variant='contained'
                                sx={{
                                  boxShadow: 'none',
                                  backgroundColor: '#ffa358',
                                }}
                                onClick={() => {}}
                              >
                                {t('verify')}
                              </BtnEdit>
                            )}
                          </Stack>
                        </StickyTableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          <ChipTransactionTableType
                            label={t(`enum_${filterType}` as any)}
                            className={filterType}
                          />
                        </TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          {FormatUtil.formatDate(
                            row.createdAt,
                            Constants.formatDateTime
                          )}
                        </TableCell>
                        <TableCell>
                          <UserAddress
                            evmAddress={toAddress}
                            url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${toAddress}`}
                            showTooltip
                          />
                        </TableCell>
                        <TableCell>
                          {HelperUtil.calcTxFee(row?.networkTransaction as any)}
                        </TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          <ChipStatus
                            label={row.networkTransaction?.status}
                            className={row.networkTransaction?.status}
                          />
                        </TableCell>
                        <TitleAmount>
                          <Typography
                            variant={'body2Semi' as any}
                            color={HelperUtil.colorTx(row, userId)}
                          >
                            <AmountTx transaction={row} userId={userId} />
                          </Typography>
                        </TitleAmount>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </>
          ) : (
            <EmptyData />
          )}
        </Table>
      </TableContainer>
      <AppPagination
        callbackChangePage={handleChangePage}
        count={transactions?.meta?.pageCount}
        page={transactions?.meta?.page + 1}
      />
    </Fragment>
  );
}
