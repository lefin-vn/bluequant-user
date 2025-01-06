import { EmptyData } from '@/components/EmptyData';
import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import { ChipNetworkTxStatus } from '@/components/chip/AppChip';
import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import {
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
import { IThemeCustom } from '../../theme/theme';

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

export function BillingComponent({ userInfo }) {
  const { transactions } = useAppSelector(getTransactionSlice);
  const t = useTranslations('index');

  const { handleChangePage } = useFetchTransaction({
    type: TransactionType.BUY_ALPHA,
    userId: userInfo?.id,
  });

  return (
    <CardWhiteShadow>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {transactions.data && transactions.data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  {/* <StickyTableCell
                    sx={{ textAlign: 'center' }}
                  >{`Alpha name`}</StickyTableCell> */}
                  <TitleTableCell sx={{ width: '25%' }}>
                    {t('duration')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'left', width: '16.66%' }}>
                    {t('profit')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'left', width: '16.66%' }}>
                    {t('fee_alpha')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '16.66%' }}>
                    {t('fee_bot')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'left', width: '16.66%' }}>
                    {t('fee_platform')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center', width: '16.66%' }}>
                    {t('status')}
                  </TitleTableCell>
                  {/* <TitleTableCell>{`${t('amount')} (USDT)`}</TitleTableCell> */}
                </TableRow>
              </TableHead>
              <TableBody>
                {React.Children.toArray(
                  transactions?.data?.map((row, index) => {
                    const filterType = HelperUtil.generateFilterType(
                      row,
                      userInfo.id
                    );

                    const targetUser = HelperUtil.senderOrReceiverByTx(
                      row,
                      userInfo.id
                    );

                    return (
                      <TableRow
                        sx={{
                          borderBottom: '1px solid rgba(224, 224, 224, 0.5)',
                          // paddingBottom: '5px',
                        }}
                      >
                        {/* <StickyTableCell sx={{ textAlign: 'center' }}>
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
                        </StickyTableCell> */}
                        <TableCell
                          sx={{
                            textAlign: 'left',
                            display: 'flex',
                            justifyContent: 'flex-start',
                            paddingBottom: '12px !important',
                          }}
                        >
                          <Stack flexDirection='column' alignItems='center'>
                            {FormatUtil.formatDate(
                              row.createdAt,
                              Constants.formatDateTimeSortYear
                            )}
                            <ArrowDownwardIcon fontSize='small' />
                            {FormatUtil.formatDate(
                              row.createdAt,
                              Constants.formatDateTimeSortYear
                            )}
                          </Stack>
                        </TableCell>
                        <TableCell
                          sx={{
                            paddingBottom: '12px',
                          }}
                        >
                          <Typography
                            variant={'body2Semi' as any}
                            color='rgb(25, 118, 210)'
                          >
                            {(Math.random() * 100).toFixed(2)} USDT
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography
                            variant={'body2Semi' as any}
                            color='rgb(25, 118, 210)'
                          >
                            {(Math.random() * 100).toFixed(2)} USDT
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography
                            variant={'body2Semi' as any}
                            color='rgb(25, 118, 210)'
                          >
                            {(Math.random() * 100).toFixed(2)} USDT
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography
                            variant={'body2Semi' as any}
                            color='rgb(25, 118, 210)'
                          >
                            {(Math.random() * 100).toFixed(2)} USDT
                          </Typography>
                        </TableCell>
                        {/* <TitleAmount>
                          <Typography
                            variant={'body2Semi' as any}
                            color={HelperUtil.colorTx(row, userInfo.id)}
                          >
                            <AmountTx transaction={row} userId={userInfo.id} />
                          </Typography>
                        </TitleAmount> */}
                        <TableCell sx={{ textAlign: 'center' }}>
                          <ChipStatus label={'PENDING'} className={'PENDING'} />
                        </TableCell>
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
    </CardWhiteShadow>
  );
}
