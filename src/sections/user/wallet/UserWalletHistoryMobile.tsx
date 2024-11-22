import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  ChipNetworkTxStatus,
  ChipTransactionTableType,
} from '@/components/chip/AppChip';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { WalletTransactionUtil } from '@/utils/walletTransaction';
import { Box, Divider, Stack, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import { TransactionSelectStatus } from './TransactionSelectStatus';
import { TransactionSelectType } from './TransactionSelectType';

const DividerWallet = styled(Divider)(({ theme }) => ({
  marginTop: 24,
  marginBottom: 24,
}));
const ChipStatus = styled(ChipNetworkTxStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

export const UserWalletHistoryMobile = ({ onChangeType, onChangeStatus }) => {
  const t = useTranslations('index');

  const { transactions, paramsGetTransactions } =
    useAppSelector(getTransactionSlice);

  const { handleChangePage } = useFetchTransaction(paramsGetTransactions);

  return (
    <Fragment>
      <CardWhiteShadow mt={1} borderRadius={0}>
        <Typography variant={'h5' as any} component='span'>
          {t('history')}
        </Typography>
        <Stack spacing={1.5} marginTop={1.5}>
          <TransactionSelectType onChange={onChangeType} />
          <TransactionSelectStatus onChange={onChangeStatus} />
        </Stack>

        <Stack flexDirection='column' marginTop={3}>
          {React.Children.toArray(
            transactions.data?.map((item) => {
              const filterType = WalletTransactionUtil.generateFilterType(item);

              return (
                <Box>
                  <Typography variant={'body2' as any} component='span'>
                    {`No ${item.id} - ${FormatUtil.formatDate(
                      item.createdAt,
                      Constants.formatOnlyFullDate
                    )}`}
                  </Typography>
                  <Stack justifyContent='space-between' marginTop={1.5}>
                    <Stack gap={1} flexDirection='column'>
                      <Typography
                        variant={'body2Semi' as any}
                        component='span'
                        color='text.primary'
                        onClick={() =>
                          window.open(
                            `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${WalletTransactionUtil.getToAddress(item)}`,
                            '_blank',
                            'noopener,noreferrer'
                          )
                        }
                      >
                        <AppTooltip
                          className='primary'
                          title={
                            WalletTransactionUtil.senderOrReceiver(item)
                              ?.evmAddress
                          }
                          arrow
                        >
                          <span>
                            {FormatUtil.ellipsisAddress(
                              WalletTransactionUtil.senderOrReceiver(item)
                                ?.evmAddress as any
                            )}
                          </span>
                        </AppTooltip>
                      </Typography>
                      <Typography variant={'body2' as any} component='span'>
                        <ChipTransactionTableType
                          label={t(`enum_${filterType}` as any)}
                          className={filterType}
                        />
                      </Typography>

                      <Typography variant={'body2' as any} component='span'>
                        {`Fee - ${WalletTransactionUtil.valueFee(item.networkTransaction)}`}
                      </Typography>
                    </Stack>
                    <Stack gap={1} flexDirection='column'>
                      <Typography
                        variant={'body2Semi' as any}
                        color={WalletTransactionUtil.colorAmount(item)}
                      >
                        {WalletTransactionUtil.valueAmount(item)}
                      </Typography>
                      <Box>
                        <ChipStatus
                          label={item.networkTransaction?.status}
                          className={item.networkTransaction?.status}
                        />
                      </Box>
                    </Stack>
                  </Stack>
                  <DividerWallet />
                </Box>
              );
            })
          )}
        </Stack>
      </CardWhiteShadow>
      <AppPagination
        callbackChangePage={handleChangePage}
        count={transactions?.meta?.pageCount}
        page={transactions?.meta?.page + 1}
      />
    </Fragment>
  );
};
