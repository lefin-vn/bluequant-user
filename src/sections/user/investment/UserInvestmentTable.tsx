import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { ModalDepositBot } from '@/components/modal/ModalDepositBot';
import { ModalRunBot } from '@/components/modal/ModalRunBot';
import { ModalStopBot } from '@/components/modal/ModalStopBot';
import { BotUserStatistics } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { useVisible } from '@/hooks/use-visible';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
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
import React, { useState } from 'react';
import {
  ChipStatus,
  TitleAmount,
  TitleTableCell,
} from '../styles/user-investment-table-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';

export function UserInvestmentTable({
  data,
  isMyProfile = false,
}: {
  data: BotUserStatistics[];
  isMyProfile?: boolean;
}) {
  const [botStatistics, setBotStatistics] = useState<BotUserStatistics>();

  const {
    open: visibleModalDepositBot,
    handleOpen: handleOpenModalDepositBot,
    handleClose: handleCloseModalDepositBot,
  } = useVisible();

  const {
    open: visibleModalRunBot,
    handleOpen: handleOpenModalRunBot,
    handleClose: closeModalRunBot,
  } = useVisible();

  const {
    open: visibleModalStopBot,
    handleOpen: openModalStopBot,
    handleClose: closeModalStopBot,
  } = useVisible();

  const t = useTranslations('index');

  const handleUpdateStatus = async (bot, value) => {
    setBotStatistics(bot);
    if (value === BotTransactionStatus.RUNNING) {
      handleOpenModalRunBot();
    } else {
      openModalStopBot();
    }
  };

  const handleOpenAjustInvestment = (bot: BotUserStatistics) => {
    handleOpenModalDepositBot();
    setBotStatistics(bot);
  };
  return (
    <Box marginTop={3}>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {data && data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell sx={{ width: '25%' }}>
                    {t('bot_name')}
                  </TitleTableCell>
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
                    {t('last_7_days')}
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
                  data.map((row, index) => (
                    <TableRow>
                      <TableCell>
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
                            <b>{row.bot?.name}</b>
                          </Stack>
                        </NavigationLink>
                      </TableCell>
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
                              {`${FormatUtil.formatCurrency(18000, 0)} `}
                            </Typography>
                          </CustomTooltip>
                          <span
                            style={{
                              color: 'rgb(69,100,132)',
                              fontSize: '14px',
                              marginLeft: '5px',
                            }}
                          >
                            {`(60%)`}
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
                        <ChipStatus label={row.status} className={row.status} />
                      </TableCell>
                      <TitleAmount>
                        <Typography
                          variant={'body2Semi' as any}
                          color={
                            Number(row?.lastSevenDays) < 0
                              ? '#D2311B'
                              : '#0F8A6F'
                          }
                        >
                          {Number(row?.lastSevenDays) < 0
                            ? `-${Math.abs(Number(row?.lastSevenDays)) || 0}%`
                            : `+${Math.abs(Number(row?.lastSevenDays)) || 0}%`}
                        </Typography>
                      </TitleAmount>
                      {isMyProfile && (
                        <TableCell>
                          <Stack gap={2}>
                            <RenderStatusContent
                              status={row.status}
                              handleOpenAjustInvestment={() =>
                                handleOpenAjustInvestment(row)
                              }
                              handleUpdateStatus={(value) =>
                                handleUpdateStatus(row, value)
                              }
                              t={t}
                            />
                          </Stack>
                        </TableCell>
                      )}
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
      {visibleModalStopBot && (
        <ModalStopBot
          bot={botStatistics?.bot as any}
          open={visibleModalStopBot}
          handleClose={closeModalStopBot}
          totalInvest={botStatistics?.totalDeposit}
        />
      )}
    </Box>
  );
}
