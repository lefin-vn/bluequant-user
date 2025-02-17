import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  ChipInvestmentStatus,
  UserActionChip,
} from '@/components/chip/AppChip';
import { useFetchUserTransactionHistories } from '@/hooks/fetch/use-fetch-user-transaction-histories';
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
import { StickyTableCell } from '@/components/table/StickyTableCell';
import { UserDto } from '@/dto/user-dto/user-dto';

export function UserActionHistories({ userInfo }: { userInfo?: UserDto }) {
  const { histories, isLoading, handleChangePage } =
    useFetchUserTransactionHistories({
      userId: userInfo?.id,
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
                      <StickyTableCell>{t('bot_name')}</StickyTableCell>
                      <TitleTableCell align='right'>
                        {t('amount')}
                      </TitleTableCell>
                      <TitleTableCell align='center'>
                        {t('date')}
                      </TitleTableCell>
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
                                <b>{row?.botUserStatistic?.bot?.name}</b>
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
                            {`${FormatUtil.formatCurrency(row?.value) || 0} USDT`}
                          </TableCell>
                          <TableCell width={150} align='center'>
                            {FormatUtil.formatDate(
                              row?.createdAt,
                              Constants.formatDateTime
                            )}
                          </TableCell>
                          <TableCell>
                            <UserActionChip
                              label={row?.type}
                              className={row?.type}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography
                              variant={'body2Semi' as any}
                              color={theme.palette.secondary.main}
                            >
                              {row?.exchangeType}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <ChipInvestmentStatus
                              label={row.botUserStatistic?.status}
                              className={row.botUserStatistic?.status}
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
