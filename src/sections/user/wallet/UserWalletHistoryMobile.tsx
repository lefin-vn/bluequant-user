import { ChipNetworkTxStatus } from '@/components/chip/AppChip';
import { Divider, styled } from '@mui/material';

const DividerWallet = styled(Divider)(({ theme }) => ({
  marginTop: 24,
  marginBottom: 24,
}));
const ChipStatus = styled(ChipNetworkTxStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

export const UserWalletHistoryMobile = ({ onChangeType, onChangeStatus }) => {
  return <></>;
  // return (
  //   <Fragment>
  //     <CardWhiteShadow mt={1} borderRadius={0}>
  //       <Typography variant={'h5' as any} component='span'>
  //         {t('history')}
  //       </Typography>
  //       <Stack spacing={1.5} marginTop={1.5}>
  //         <TransactionSelectType onChange={onChangeType} />
  //         <TransactionSelectStatus onChange={onChangeStatus} />
  //       </Stack>

  //       <Stack flexDirection='column' marginTop={3}>
  //         {React.Children.toArray(
  //           transactions.data?.map((item) => {
  //             const filterType = WalletTransactionUtil.generateFilterType(item);

  //             return (
  //               <Box>
  //                 <Typography variant={'body2' as any} component='span'>
  //                   {`No ${item.id} - ${FormatUtil.formatDate(
  //                     item.createdAt,
  //                     Constants.formatOnlyFullDate
  //                   )}`}
  //                 </Typography>
  //                 <Stack justifyContent='space-between' marginTop={1.5}>
  //                   <Stack gap={1} flexDirection='column'>
  //                     <Typography
  //                       variant={'body2Semi' as any}
  //                       component='span'
  //                       color='text.primary'
  //                       onClick={() =>
  //                         window.open(
  //                           `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${WalletTransactionUtil.getToAddress(item)}`,
  //                           '_blank',
  //                           'noopener,noreferrer'
  //                         )
  //                       }
  //                     >
  //                       <AppTooltip
  //                         className='primary'
  //                         title={
  //                           WalletTransactionUtil.senderOrReceiver(item)
  //                             ?.evmAddress
  //                         }
  //                         arrow
  //                       >
  //                         <span>
  //                           {FormatUtil.ellipsisAddress(
  //                             WalletTransactionUtil.senderOrReceiver(item)
  //                               ?.evmAddress as any
  //                           )}
  //                         </span>
  //                       </AppTooltip>
  //                     </Typography>
  //                     <Typography variant={'body2' as any} component='span'>
  //                       <ChipTransactionTableType
  //                         label={t(`enum_${filterType}` as any)}
  //                         className={filterType}
  //                       />
  //                     </Typography>

  //                     <Typography variant={'body2' as any} component='span'>
  //                       {`Fee - ${WalletTransactionUtil.calcTxFee(item.networkTransaction)}`}
  //                     </Typography>
  //                   </Stack>
  //                   <Stack gap={1} flexDirection='column'>
  //                     <Typography
  //                       variant={'body2Semi' as any}
  //                       color={WalletTransactionUtil.colorTx(item)}
  //                     >
  //                       {WalletTransactionUtil.valueAmount(item)}
  //                     </Typography>
  //                     <Box>
  //                       <ChipStatus
  //                         label={item.networkTransaction?.status}
  //                         className={item.networkTransaction?.status}
  //                       />
  //                     </Box>
  //                   </Stack>
  //                 </Stack>
  //                 <DividerWallet />
  //               </Box>
  //             );
  //           })
  //         )}
  //       </Stack>
  //     </CardWhiteShadow>
  //     <AppPagination
  //       callbackChangePage={handleChangePage}
  //       count={transactions?.meta?.pageCount}
  //       page={transactions?.meta?.page + 1}
  //     />
  //   </Fragment>
  // );
};
