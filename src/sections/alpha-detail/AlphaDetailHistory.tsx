'use client';

import { UserAvatarAddress } from '@/common/user/UserAvatarAddress';
import { EmptyData } from '@/components/EmptyData';
import { CardWhiteShadow } from '@/components/card/Card';
import { AlphaHistoryModal } from '@/components/modal/ModalAlphaHistory';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useFetchAlphaDetailHistory } from '@/hooks/fetch/use-fetch-alpha-detail-history';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import {
  Button,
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
import React, { useContext } from 'react';

const TableMain = styled(TableContainer)(({ theme }) => ({
  '& th': {
    padding: '16px 5px',
    fontSize: '12px !important',
    lineHeight: '16px !important',
  },
  '& td': {
    padding: '4px 5px !important',
  },
  '& .first-child td': {
    paddingTop: '16px !important',
  },
})) as typeof Typography;

export const AlphaDetailHistory = () => {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);
  const {
    handleClose: closeAlphaHistory,
    handleOpen: openAlphaHistory,
    open: visibleAlphaHistory,
    data: dataAlphaHistory,
    itemCount: itemCountAlphaHistory,
    onLoadMore,
    setLoading: setLoadingAlphaHistory,
    loading: loadingAlphaHistory,
  } = useFetchAlphaDetailHistory(alpha?.id as number);

  return (
    <CardWhiteShadow sx={{ padding: 2 }} mt={2}>
      <Typography variant={'body' as any}>{t('alpha_history')}</Typography>
      <TableMain className='app-table' component={Paper}>
        <Table aria-label='simple table'>
          <TableHead sx={{ marginBottom: '16px !important' }}>
            <TableRow>
              <TableCell width={'40%'}>{t('buyer_name')}</TableCell>
              <TableCell
                sx={{ textAlign: 'center' }}
              >{`${t('amount')} (USDT)`}</TableCell>
              <TableCell sx={{ textAlign: 'center' }}>{t('date')}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {React.Children.toArray(
              dataAlphaHistory.slice(0, 5).map((row) => {
                const amount = HelperUtil.calcTxAmount(row);
                return (
                  <TableRow>
                    <TableCell>
                      <Stack alignItems='flex-start'>
                        <UserAvatarAddress
                          evmAddress={row?.sender?.evmAddress}
                          name={row?.sender?.name}
                          userId={row?.sender?.id}
                          avatar={row?.sender?.avatar}
                          sizeAvatar={20}
                          fontSizeName={13}
                          fontSizeAddress={12}
                        />
                      </Stack>
                    </TableCell>
                    <AppTooltip
                      title={`${FormatUtil.formatCurrency(amount, 0)} USDT`}
                      arrow
                      className='primary'
                    >
                      <TableCell>
                        <Stack alignItems='center' justifyContent='center'>
                          <Typography
                            sx={{
                              textAlign: 'center',
                              fontSize: '13px',
                              fontWeight: '600 !important',
                              maxWidth: '40px',
                              cursor: 'pointer',
                            }}
                            className='ellipsis'
                          >
                            {`${FormatUtil.formatCurrency(amount, 0)}` || 0}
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
                    </AppTooltip>
                    <TableCell>
                      {FormatUtil.formatDate(
                        row.createdAt,
                        Constants.formatOnlyFullDate
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableMain>
      {!itemCountAlphaHistory && <EmptyData />}
      <Button
        fullWidth
        variant='outlined'
        disabled={!itemCountAlphaHistory}
        color='inherit'
        sx={{ marginTop: 2 }}
        onClick={openAlphaHistory}
      >
        {t('btn_seeall')}
      </Button>
      <AlphaHistoryModal
        visible={visibleAlphaHistory}
        data={dataAlphaHistory}
        onLoadMore={onLoadMore}
        onClose={closeAlphaHistory}
        itemCount={itemCountAlphaHistory as number}
        setLoading={setLoadingAlphaHistory}
        loading={loadingAlphaHistory}
      />
    </CardWhiteShadow>
  );
};
