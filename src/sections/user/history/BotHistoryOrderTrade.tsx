import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import { OrderSideChip, OrderStatusChip } from '@/components/chip/AppChip';
import { useFetchBotOrderTrade } from '@/hooks/fetch/use-fetch-bot-order-trade';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { TitleTableCell } from '../styles/user-investment-table-style';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { StickyTableCell } from '@/components/table/StickyTableCell';

export function BotHistoryOrderTrade() {
  const { myProfile } = useAppSelector(getUserSlice);
  const { histories, isLoading, handleChangePage } = useFetchBotOrderTrade({
    userId: myProfile?.id,
  });

  const t = useTranslations('index');
  const theme = useTheme();

  return (
    <Box marginTop={3}>
      <CardWhiteShadow mt={1} sx={{ paddingY: 3 }}>
        <Stack gap={3} flexDirection='column'>
          <Typography variant={'h5' as any} component='span'>
            {t('history')}
          </Typography>
          {isLoading && <LinearProgress sx={{ marginBottom: 1 }} />}
          <TableContainer className='app-table' component={Paper}>
            <Table sx={{ minWidth: 900 }} aria-label='simple table'>
              {histories.data && histories?.data.length > 0 ? (
                <>
                  <TableHead>
                    <TableRow>
                      <StickyTableCell>Order ID</StickyTableCell>
                      <StickyTableCell left={91.5}>
                        {t('bot_name')}
                      </StickyTableCell>
                      <TitleTableCell align='right'>
                        {t('amount')}
                      </TitleTableCell>
                      <TitleTableCell>{t('date')}</TitleTableCell>
                      <TitleTableCell>Token</TitleTableCell>
                      <TitleTableCell>{t('type')}</TitleTableCell>
                      <TitleTableCell>{t('exchange')}</TitleTableCell>
                      <TitleTableCell>{t('status')}</TitleTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {React.Children.toArray(
                      histories.data.map((row, index) => (
                        <TableRow>
                          <StickyTableCell>
                            <Typography variant={'body2Semi' as any}>
                              {row?.orderId}
                            </Typography>
                          </StickyTableCell>
                          <StickyTableCell left={91.5}>
                            <NavigationLink
                              href={`/bot/${row?.bot?.id}`}
                              style={{
                                textDecoration: 'none',
                                color: 'unset',
                              }}
                            >
                              <Stack spacing={2} alignItems={'center'}>
                                <Avatar
                                  src={
                                    GenerateUtil.url(
                                      row?.botStatistic?.bot?.avatar
                                    ) || Constants.defaultAlphaImage
                                  }
                                  sx={{
                                    width: 38,
                                    height: 38,
                                  }}
                                  alt='robot avatar'
                                />
                                <b>{row?.bot?.name}</b>
                              </Stack>
                            </NavigationLink>
                          </StickyTableCell>
                          <TableCell
                            align='right'
                            sx={{
                              color: '#1976d2 !important',
                              fontWeight: 'bold !important',
                            }}
                          >
                            {`${FormatUtil.formatCurrency(row?.cummulativeQuoteQty) || 0} USDT`}
                          </TableCell>
                          <TableCell>
                            {FormatUtil.formatDate(
                              row?.createdAt,
                              Constants.formatDateTime
                            )}
                          </TableCell>
                          <TableCell>
                            <Stack spacing={2} alignItems={'center'}>
                              <Avatar
                                src={
                                  GenerateUtil.url(row?.token?.avatar) ||
                                  Constants.defaultAlphaImage
                                }
                                sx={{
                                  width: 38,
                                  height: 38,
                                }}
                                alt='token avatar'
                              />
                              <b>{row?.token?.code}</b>
                            </Stack>
                          </TableCell>

                          <TableCell>
                            <OrderSideChip
                              label={row?.side}
                              className={row?.side}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography
                              variant={'body2Semi' as any}
                              color={theme.palette.secondary.main}
                            >
                              {row?.exchange}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <OrderStatusChip
                              label={row.status}
                              className={row.status}
                            />
                          </TableCell>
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
        </Stack>
        {!!histories?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={histories.meta.pageCount}
            page={histories.meta.page + 1}
          />
        )}
      </CardWhiteShadow>
    </Box>
  );
}
