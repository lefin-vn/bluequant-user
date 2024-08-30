import { UserAvatarAddress } from '@/common/user/UserAvatarAddress';
import { TransactionDto } from '@/dto/transaction-dto/transaction-dto';
import { useWalletTransaction } from '@/hooks/use-wallet-transaction';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import {
  Button,
  DialogTitle,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppScroll } from '../Scroll';
import { AppModal } from './AppModal';
import { SkeletonComponent } from './ModalFavorite';

export const AlphaHistoryModal = ({
  visible,
  data,
  onLoadMore,
  onClose,
  itemCount,
  loading,
  setLoading,
}: {
  visible: boolean;
  data: TransactionDto[];
  onLoadMore: (d: any) => void;
  onClose: () => void;
  itemCount: number;
  setLoading: (d: any) => void;
  loading: boolean;
}) => {
  const [page, setPage] = useState(1);
  const t = useTranslations('index');
  const limit = 7;
  const loadMore = page * limit < itemCount;
  const handleLoadMore = async () => {
    setLoading(true);
    await onLoadMore(page);
    setPage(page + 1);
    setLoading(false);
  };
  const { calculateAmount } = useWalletTransaction();

  return (
    <AppModal onClose={onClose} open={visible} width={600}>
      <DialogTitle textAlign={'center'} sx={{ padding: 0 }}>
        <Typography variant='h5'>{t('alpha_history')}</Typography>
      </DialogTitle>
      <AppScroll
        sx={{
          maxHeight: '300px',
          overflowY: 'auto',
          paddingRight: '16px',
          marginTop: '16px',
        }}
      >
        <Table aria-label='simple table' sx={{ borderCollapse: 'collapse' }}>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow sx={{ borderBottom: 'none !important' }}>
              <TableCell width={'50%'}>{t('buyer_name')}</TableCell>
              <TableCell
                sx={{ textAlign: 'center' }}
              >{`${t('amount')} (USDT)`}</TableCell>
              <TableCell sx={{ textAlign: 'center' }}>{t('date')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {React.Children.toArray(
              data?.map((row, index) => (
                <TableRow>
                  <TableCell sx={{ borderBottom: 'none' }}>
                    <Stack alignItems='flex-start'>
                      <UserAvatarAddress
                        evmAddress={row?.sender?.evmAddress}
                        name={row?.sender?.name}
                        userId={row?.sender?.id}
                        avatar={row?.sender?.avatar}
                        sizeAvatar={30}
                        fontSizeName={16}
                        fontSizeAddress={15}
                      />
                    </Stack>
                  </TableCell>

                  <TableCell sx={{ borderBottom: 'none' }}>
                    <Stack alignItems='center' justifyContent='center'>
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontSize: '15px',
                          fontWeight: '600 !important',
                          maxWidth: '100px',
                          cursor: 'pointer',
                        }}
                        className='ellipsis'
                      >
                        {`${FormatUtil.formatCurrency(calculateAmount(row))}`}
                      </Typography>
                      <span
                        style={{
                          color: 'rgb(0 0 0 / 77%)',
                          fontWeight: 'normal',
                          marginLeft: '3px',
                        }}
                      >
                        $
                      </span>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ borderBottom: 'none' }}>
                    {FormatUtil.formatDate(
                      row.createdAt,
                      Constants.formatOnlyFullDate
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        {loading && <SkeletonComponent />}
        {loadMore && (
          <Stack alignItems='center' justifyContent='center'>
            <Button onClick={handleLoadMore} disabled={loading}>
              {loading ? 'Loading...' : 'Load More'}
            </Button>
          </Stack>
        )}
      </AppScroll>
    </AppModal>
  );
};
