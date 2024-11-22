import { UserAddress } from '@/common/user/UserAddress';
import { UserAvatarAddress } from '@/common/user/UserAvatarAddress';
import { ChipNetworkTxStatus } from '@/components/chip/AppChip';
import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { AppPagination } from '@/components/Pagination';
import {
  NetworkTxStatus,
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  Chip,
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
import React, { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { BtnEdit } from '../styles/user-investment-status-content-style';
import { WalletTransactionUtil } from '@/utils/walletTransaction';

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

export function AlphaHistory({ userInfo }) {
  const { transactions } = useAppSelector(getTransactionSlice);
  const t = useTranslations('index');
  const { handleChangePage } = useFetchTransaction({
    type: TransactionType.BUY_ALPHA,
    userId: userInfo?.id,
  });

  return (
    <Fragment>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {transactions.data && transactions.data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell
                    sx={{ textAlign: 'center' }}
                  >{`Alpha name`}</TitleTableCell>
                  <TitleTableCell>{t('transaction_hash')}</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}></TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('date')}
                  </TitleTableCell>
                  <TitleTableCell>{t('fee')}(ETH)</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell>{`${t('amount')} (USDT)`}</TitleTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {React.Children.toArray(
                  transactions?.data?.map((row, index) => {
                    const filterType =
                      WalletTransactionUtil.generateFilterType(row);
                    console.log(filterType);
                    return (
                      <TableRow>
                        <TableCell sx={{ textAlign: 'center' }}>
                          <NavigationLink
                            href={`/alpha/${row?.alpha?.slug + '_' + row?.alpha?.id}`}
                            style={{ textDecoration: 'none' }}
                          >
                            <Stack alignItems='center'>
                              <Avatar
                                src={
                                  GenerateUtil.url(row?.alpha?.avatar) ||
                                  Constants.defaultAlphaImage
                                }
                                sx={{
                                  width: 38,
                                  height: 38,
                                  marginRight: '8px',
                                }}
                                alt={`alpha ${row?.alpha?.name} avatar`}
                              />
                              <Typography
                                variant={'body2Semi' as any}
                                color='text.primary'
                                className='ellipsis'
                                maxWidth={100}
                              >
                                {row?.alpha?.name}
                              </Typography>
                            </Stack>
                          </NavigationLink>
                        </TableCell>
                        <TableCell>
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
                        </TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          <Stack direction='column'>
                            {filterType === TransactionTableType.SELL_ALPHA && (
                              <Stack alignItems='center'>
                                <Chip
                                  label='Buyer'
                                  sx={{
                                    fontWeight: '600',
                                    height: 'unset',
                                    color: '#fff',
                                    borderRadius: '6px',
                                    padding: '1px 5px',
                                    background: '#1976d2',
                                    marginRight: '6px',
                                  }}
                                />
                                <UserAvatarAddress
                                  evmAddress={row?.sender?.evmAddress}
                                  name={row?.sender?.name}
                                  userId={row?.sender?.id}
                                  avatar={row?.sender?.avatar}
                                />
                              </Stack>
                            )}
                            {filterType === TransactionTableType.BUY_ALPHA && (
                              <Stack alignItems='center'>
                                <Chip
                                  label='Seller'
                                  sx={{
                                    fontWeight: '600',
                                    height: 'unset',
                                    color: '#fff',
                                    borderRadius: '6px',
                                    padding: '1px 5px',
                                    background: ' #D2311B',
                                    marginRight: '6px',
                                  }}
                                />
                                <UserAvatarAddress
                                  evmAddress={row?.receiver?.evmAddress}
                                  name={row?.receiver?.name}
                                  userId={row?.receiver?.id}
                                  avatar={row?.receiver?.avatar}
                                />
                              </Stack>
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          {FormatUtil.formatDate(
                            row.createdAt,
                            Constants.formatDateTime
                          )}
                        </TableCell>

                        <TableCell>
                          {`${WalletTransactionUtil.valueFee(row.networkTransaction)}`}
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
                            color={WalletTransactionUtil.colorAmount(row)}
                          >
                            {WalletTransactionUtil.valueAmount(row)}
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

        <Box sx={{ marginBottom: '15px ' }}>
          <AppPagination
            callbackChangePage={handleChangePage}
            count={transactions?.meta?.pageCount}
            page={transactions?.meta?.page + 1}
          />
        </Box>
      </TableContainer>
    </Fragment>
  );
}
