import { Fragment, useEffect, useState } from 'react';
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
import { FormatUtil } from '@/utils/format';
import { IThemeCustom } from '../../theme/theme';
import { ListWalletData } from '@/data/my-page-wallet-data';
import { ChipTypeStatus, ChipAlphaStatus } from '@/components/AppChip';
import { EmptyData } from '@/components/EmptyData';
import {
  GetTransactionsDto,
  TransactionActionType,
  TransactionDto,
  TransactionType,
  UserTransactionDto,
  TActiveState,
  NetworkTxStatus,
} from '@/dto/transaction-dto/transaction-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { AppTooltip } from '@/components/AppToolTip';
import { BtnEdit } from '../styles/user-investment-status-content-style';
import dayjs from 'dayjs';
import Link from '@mui/material/Link';

const TitleTableCell = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
}));

const TitleAmount = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
}));

const ChipStatus = styled(ChipAlphaStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

const urlTransactionHash = 'https://sepolia.etherscan.io/tx/';

export function UserWalletTable({
  params = {},
}: {
  params?: GetTransactionsDto;
}) {
  const { transactions } = useAppSelector(getTransactionSlice);
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);
  const { handleFilter, handleResetFilter } = useFetchTransaction(params);

  const generateUserTransaction = (
    idSender?: number,
    sender?: UserTransactionDto,
    receiver?: UserTransactionDto,
    onlyEvmAddress?: boolean
  ) => {
    const user = idSender === myProfile?.id ? receiver : sender;

    if (onlyEvmAddress) {
      return user?.evmAddress;
    }

    return (
      user?.name || FormatUtil.ellipsisCenter(user?.evmAddress as string, 6, 6)
    );
  };

  const caculateAmount = (transaction) => {
    return transaction;
  };

  const generateType = (transaction) => {
    const isISell = transaction.receiverId === myProfile?.id ? true : false;

    if (transaction.type === TransactionType.BUY_ALPHA) {
      return isISell ? TActiveState.SELL_ALPHA : TActiveState.BUY_ALPHA;
    }
    return transaction.type;
  };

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
                  >{`STT`}</TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('transaction_hash')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%', textAlign: 'center' }}>
                    {t('type')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%', textAlign: 'center' }}>
                    {t('date')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('sender_or_receiver')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('fee')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%', textAlign: 'center' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('amount')}
                  </TitleTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {React.Children.toArray(
                  transactions?.data?.map((row, index) => (
                    <TableRow>
                      <TableCell sx={{ textAlign: 'center' }}>
                        {row.id}
                      </TableCell>
                      <TableCell>
                        <Stack spacing={1} alignItems='center'>
                          <Typography
                            variant={'body2Semi' as any}
                            color='text.primary'
                          >
                            <AppTooltip
                              className='primary'
                              title={
                                <Link
                                  href={`${urlTransactionHash}${row.networkTransaction?.txHash}`}
                                  target='_blank'
                                  rel='noopener noreferrer' // Đảm bảo an toàn
                                  underline='hover' // Kiểu underline khi hover
                                  style={{ color: 'inherit' }} // Giữ nguyên màu của link
                                >
                                  {`${urlTransactionHash}${row.networkTransaction?.txHash}`}
                                </Link>
                              }
                              arrow
                            >
                              <span>
                                {FormatUtil.ellipsisCenter(
                                  row.networkTransaction?.txHash as string,
                                  6,
                                  6
                                )}
                              </span>
                            </AppTooltip>
                          </Typography>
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
                        <ChipTypeStatus
                          label={FormatUtil.formatTypeTransaction(
                            generateType(row)
                          )}
                          className={generateType(row)}
                        />
                      </TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>
                        {dayjs(row.createdAt)
                          .startOf('month')
                          .format('DD/MM/YYYY')}
                      </TableCell>
                      <TableCell>
                        <AppTooltip
                          className='primary'
                          title={
                            generateUserTransaction(
                              row.senderId,
                              row.sender,
                              row.receiver,
                              true
                            ) as string
                          }
                          arrow
                        >
                          <span>
                            {generateUserTransaction(
                              row.senderId,
                              row.sender,
                              row.receiver
                            )}
                          </span>
                        </AppTooltip>
                      </TableCell>
                      <TableCell>{row.networkTransaction?.gasPrice}</TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>
                        <ChipStatus
                          label={row.networkTransaction?.status}
                          className={row.networkTransaction?.status}
                        />
                      </TableCell>
                      <TitleAmount>
                        <Typography
                          variant={'body2Semi' as any}
                          color={
                            caculateAmount(
                              row.networkTransaction?.transactionLogs
                            ) < 0
                              ? '#D2311B'
                              : '#0F8A6F'
                          }
                        >
                          {caculateAmount(
                            row.networkTransaction?.transactionLogs
                          ) < 0
                            ? `- ${Math.abs(caculateAmount(row.networkTransaction?.transactionLogs))} (USDT)`
                            : `+ ${Math.abs(caculateAmount(row.networkTransaction?.transactionLogs))} (USDT)`}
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
