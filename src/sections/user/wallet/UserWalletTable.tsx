import {
  ChipAlphaStatus,
  ChipTransactionTableType,
} from '@/components/chip/AppChip';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { EmptyData } from '@/components/EmptyData';
import {
  GetTransactionsDto,
  TransactionDto,
} from '@/dto/transaction-dto/transaction-dto';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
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
import Link from '@mui/material/Link';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { BtnEdit } from '../styles/user-investment-status-content-style';
import {
  NetworkTxStatus,
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';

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

  const calculateAmount = (transaction) => {
    return transaction;
  };

  const generateFilterType = (transaction: TransactionDto) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        if (!!transaction.alphaId) {
          return isReceiver
            ? TransactionTableType.SELL_ALPHA
            : TransactionTableType.BUY_ALPHA;
        }
      default:
        return transaction.type;
    }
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
                  >{`ID`}</TitleTableCell>
                  <TitleTableCell>{t('transaction_hash')}</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('type')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('date')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>
                    {t('sender_or_receiver')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>{t('fee')}</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>{t('amount')}</TitleTableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {React.Children.toArray(
                  transactions?.data?.map((row, index) => {
                    const senderOrReceiver = HelperUtil.getSenderOrReceiver(
                      myProfile?.id as any,
                      row.senderId as any,
                      row.sender as any,
                      row.receiver as any
                    );
                    const amount = calculateAmount(
                      row.networkTransaction?.transactionLogs
                    );

                    const filterType = generateFilterType(row);

                    return (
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
                                  {FormatUtil.ellipsisAddress(
                                    row.networkTransaction?.txHash as any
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
                          <ChipTransactionTableType
                            label={t(`enum_${filterType}` as any)}
                            className={filterType}
                          />
                        </TableCell>
                        <TableCell sx={{ textAlign: 'center' }}>
                          {FormatUtil.formatDate(
                            row.createdAt,
                            Constants.formatOnlyFullDate
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography
                            variant={'body2Semi' as any}
                            color='text.primary'
                          >
                            <AppTooltip
                              className='primary'
                              title={senderOrReceiver?.evmAddress}
                              arrow
                            >
                              <span>
                                {FormatUtil.ellipsisAddress(
                                  senderOrReceiver?.evmAddress
                                )}
                              </span>
                            </AppTooltip>
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {row.networkTransaction?.gasPrice}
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
                            color={amount < 0 ? '#D2311B' : '#0F8A6F'}
                          >
                            {amount < 0
                              ? `- ${Math.abs(amount)} (USDT)`
                              : `+ ${Math.abs(amount)} (USDT)`}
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
    </Fragment>
  );
}
