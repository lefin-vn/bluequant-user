import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { ModalDepositBot } from '@/components/modal/ModalDepositBot';
import { ModalRunBot } from '@/components/modal/ModalRunBot';
import { StickyTableCell } from '@/components/table/StickyTableCell';
import { BotUserStatistic } from '@/dto/bot-dto/bot-dto';
import { useInvestmentAction } from '@/hooks/user-investment-action';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { NumUtil } from '@/utils/number';
import {
  Avatar,
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import {
  ChipStatus,
  TitleAmount,
  TitleTableCell,
} from '../styles/user-investment-table-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { ModalViewDetailInvest } from '@/components/modal/ModalViewDetailInvest';

export function UserInvestmentTable({
  data,
  isMyProfile = false,
}: {
  data: BotUserStatistic[];
  isMyProfile?: boolean;
}) {
  const t = useTranslations('index');

  const {
    visibleModalDepositBot,
    handleCloseModalDepositBot,
    visibleModalRunBot,
    closeModalRunBot,
    handleUpdateStatus,
    visibleModalViewDetail,
    handleCloseModalViewDetail,
    openInvestMore,
    botStatistics,
    openViewDetail,
  } = useInvestmentAction();

  return (
    <Box marginTop={3}>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {data && data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <StickyTableCell sx={{ width: '25%' }}>
                    {t('bot_name')}
                  </StickyTableCell>
                  <TitleTableCell sx={{ width: '15%' }} align='right'>
                    {t('investment')} (USDT)
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('last_run')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    PNL (USDT)
                  </TitleTableCell>
                  {isMyProfile && (
                    <TitleTableCell sx={{ width: '20%' }}>
                      {t('actions')}
                    </TitleTableCell>
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {React.Children.toArray(
                  data.map((row, index) => {
                    const profit = Number((row as any)?.tradeInfo?.profit);
                    return (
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
                                  GenerateUtil.url(row?.bot?.avatar) ||
                                  Constants.defaultAlphaImage
                                }
                                sx={{
                                  width: 38,
                                  height: 38,
                                }}
                                alt='robot avatar'
                              />
                              <b>{GenerateUtil.generateBotName(row?.bot)}</b>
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
                          {`${FormatUtil.formatCurrency(row.totalDeposit) || 0}`}
                          <Stack justifyContent='flex-end'>
                            <CustomTooltip title='Amount used'>
                              <Typography
                                sx={{
                                  cursor: 'pointer',
                                  fontSize: '14px',
                                  color: 'purple',
                                  fontWeight: 600,
                                }}
                              >
                                {`${FormatUtil.formatCurrency(row.totalTrade, 0)} `}
                              </Typography>
                            </CustomTooltip>
                            <span
                              style={{
                                color: 'rgb(69,100,132)',
                                fontSize: '14px',
                                marginLeft: '5px',
                              }}
                            >
                              {`(${NumUtil.percentage(row.totalTrade, row.totalDeposit)}%)`}
                            </span>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          {FormatUtil.formatDate(
                            row.lastDateRun,
                            Constants.formatDateTime
                          )}
                        </TableCell>
                        <TableCell>
                          <ChipStatus
                            label={row.status}
                            className={row.status}
                          />
                        </TableCell>
                        <TitleAmount>
                          {!isNaN(profit) && (
                            <Typography
                              variant={'body2Semi' as any}
                              color={Number(profit) < 0 ? '#D2311B' : '#0F8A6F'}
                            >
                              {`${profit < 0 ? '' : '+'}${FormatUtil.formatCurrency(profit, 0)}`}
                              {/* {Number(row?.lastSevenDays) < 0
                              ? `-${Math.abs(Number(row?.lastSevenDays)) || 0}%`
                              : `+${Math.abs(Number(row?.lastSevenDays)) || 0}%`} */}
                            </Typography>
                          )}
                        </TitleAmount>
                        {isMyProfile && (
                          <TableCell>
                            <Stack gap={2}>
                              <RenderStatusContent
                                status={row.status}
                                openInvestMore={() => openInvestMore(row)}
                                onUpdateStatus={(value) =>
                                  handleUpdateStatus(row, value)
                                }
                                openViewDetail={() => openViewDetail(row)}
                                t={t}
                              />
                            </Stack>
                          </TableCell>
                        )}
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
      <ModalDepositBot
        open={visibleModalDepositBot}
        handleClose={handleCloseModalDepositBot}
        bot={botStatistics?.bot as any}
        totalDeposit={botStatistics?.totalDeposit}
        isOnProfile
      />
      <ModalRunBot
        open={visibleModalRunBot}
        handleClose={closeModalRunBot}
        bot={botStatistics?.bot as any}
        totalInvest={botStatistics?.totalDeposit}
      />
      <ModalViewDetailInvest
        open={visibleModalViewDetail}
        handleClose={handleCloseModalViewDetail}
        data={botStatistics?.bot as any}
      />
    </Box>
  );
}
