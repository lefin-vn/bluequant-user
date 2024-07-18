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

const urlTransactionHash = `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/tx/`;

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
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        const price = JSON.parse(
          transaction.networkTransaction.transactionLogs
        ).price;
        const convertPrice = price / 1e18;
        return convertPrice;
      case TransactionType.ERC20_APPROVE:
        const tokenId = JSON.parse(
          transaction.networkTransaction.transactionLogs
        ).tokenId;
        const converttokenId = tokenId / 1e18;
        return converttokenId;
    }
  };
  const ValueColumnAmount = (transaction) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        if (!!transaction.alphaId) {
          return isReceiver
            ? `- ${calculateAmount(transaction)}$ `
            : `+ ${calculateAmount(transaction)}$ `;
        }
      case TransactionType.ERC20_APPROVE:
        return (
          <AppTooltip
            className='primary'
            title={<>{`${calculateAmount(transaction)}$`}</>}
            arrow
          >
            <Chip
              label={'Big int'}
              sx={{
                backgroundColor: '#800080b3',
                color: 'white',
                padding: '1px 12px',
                borderRadius: '6px',
                height: 'unset',
              }}
            />
          </AppTooltip>
        );
    }
  };
  const ValueColumnFee = (transaction) => {
    const fee = (Number(transaction.gasPrice) * transaction.gas) / 1e18;
    return FormatUtil.convertCurrency(fee);
  };
  const ColorColumnAmount = (transaction) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        if (!!transaction.alphaId) {
          return isReceiver ? '#D2311B' : '#0F8A6F';
        }
    }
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
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('to')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>{t('fee')}</TitleTableCell>
                  <TitleTableCell sx={{ textAlign: 'center' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{}}>{t('amount')}($)</TitleTableCell>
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
                    const ValueColumnTo = () => {
                      switch (row.type) {
                        case TransactionType.BUY_ALPHA:
                          return senderOrReceiver.evmAddress;
                        default:
                          return row?.networkTransaction?.to;
                      }
                    };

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
                                title={row.networkTransaction?.txHash}
                                arrow
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                }}
                              >
                                <Box
                                  onClick={() =>
                                    window.open(
                                      `${urlTransactionHash}${row.networkTransaction?.txHash}`,
                                      '_blank',
                                      'noopener,noreferrer'
                                    )
                                  }
                                  sx={{
                                    cursor: 'pointer',
                                    transition: 'opacity 0.3s',
                                    '&:hover': {
                                      opacity: 0.6,
                                    },
                                  }}
                                >
                                  {FormatUtil.ellipsisAddress(
                                    row.networkTransaction?.txHash as any
                                  )}
                                </Box>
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
                              title={ValueColumnTo()}
                              arrow
                            >
                              <Box
                                onClick={() =>
                                  window.open(
                                    `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${ValueColumnTo()}`,
                                    '_blank',
                                    'noopener,noreferrer'
                                  )
                                }
                                sx={{
                                  cursor: 'pointer',
                                  transition: 'opacity 0.3s',
                                  '&:hover': {
                                    opacity: 0.6,
                                  },
                                }}
                              >
                                {FormatUtil.ellipsisAddress(
                                  ValueColumnTo() as string
                                )}
                              </Box>
                            </AppTooltip>
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {`${ValueColumnFee(row.networkTransaction)}`}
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
                            color={ColorColumnAmount(row)}
                          >
                            {ValueColumnAmount(row)}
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
