import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';
import { AppBackdrop } from '@/components/AppBackdrop';
import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { AppModal } from '@/components/modal/AppModal';
import { ModalRunBot } from '@/components/modal/ModalRunBot';
import { ModalStopBot } from '@/components/modal/ModalStopBot';
import { BotUserStatistics } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { useVisible } from '@/hooks/use-visible';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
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
import { toast } from 'react-toastify';
import {
  BtnModalCancel,
  BtnModalSave,
  CapitalModalInput,
  ChipStatus,
  LabelModalInput,
  LabelMount,
  LabelNameBot,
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
  const [inputValueCapital, setInputValueCapital] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { usdtBalance } = useAppSelector(getWalletSlice);
  const [bot, setBot] = useState<BotUserStatistics>();
  const dispatch = useAppDispatch();
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);

  const {
    open: editCapital,
    handleOpen: handleOpenEditCapital,
    handleClose: handleCloseEditCapital,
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

  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };

  const handleDeposit = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.deposit(bot?.bot?.id, {
        amount: Number(inputValueCapital),
      });
      toast.success(t('deposit_successfully'));
      setIsLoading(false);
      handleCloseEditCapital();
      dispatch(getBotTransactionStart(paramsGetBotTransaction));
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    } finally {
      setInputValueCapital('');
    }
  };

  const handleUpdateStatus = async (bot, value) => {
    setBot(bot);
    if (value === BotTransactionStatus.RUNNING) {
      handleOpenModalRunBot();
    } else {
      openModalStopBot();
    }
  };

  const handleOpenAjustInvestment = (bot: BotUserStatistics) => {
    handleOpenEditCapital();
    setBot(bot);
  };
  return (
    <Box marginTop={3}>
      <AppBackdrop isLoading={isLoading} />
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {data && data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell sx={{ width: '15%' }}>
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
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('last_7_days')}
                  </TitleTableCell>
                  {isMyProfile && (
                    <TitleTableCell sx={{ width: '30%' }}>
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
                        {`${FormatUtil.formatCurrency(row.totalDeposit) || 0} USDT`}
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
      <AppModal open={editCapital} onClose={handleCloseEditCapital}>
        <Box px={2}>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='p' align='center'>
              {t('adjust_investment')}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>{bot?.bot?.name}</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{`${t('total_invest')}`}:</LabelMount>
                  <Typography
                    color={'rgb(25, 118, 210)'}
                    fontWeight={700}
                    fontSize={20}
                  >
                    {`${FormatUtil.formatCurrency(bot?.totalDeposit) || 0} `}
                    <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
                  </Typography>
                </Stack>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('amount')}</LabelMount>
                  <BalanceLabelValue balance={usdtBalance} />
                </Stack>
                <Stack
                  borderRadius={1.5}
                  border='2px solid rgba(42, 133, 255, 0.25)'
                >
                  <LabelModalInput>USDT</LabelModalInput>
                  <CapitalModalInput
                    value={inputValueCapital}
                    onChange={handleChangeCapital}
                  ></CapitalModalInput>
                </Stack>
              </Stack>
            </Stack>
            <Stack gap={2} justifyContent='center'>
              <BtnModalCancel
                variant='outlined'
                onClick={handleCloseEditCapital}
              >
                {t('cancel')}
              </BtnModalCancel>
              <BtnModalSave
                className='custom'
                variant='contained'
                disabled={!inputValueCapital}
                onClick={handleDeposit}
              >
                {t('save')}
              </BtnModalSave>
            </Stack>
          </Stack>
        </Box>
      </AppModal>
      <ModalRunBot
        open={visibleModalRunBot}
        handleClose={closeModalRunBot}
        bot={bot?.bot as any}
        totalInvest={bot?.totalDeposit}
      />
      <ModalStopBot
        bot={bot?.bot as any}
        open={visibleModalStopBot}
        handleClose={closeModalStopBot}
        totalInvest={bot?.totalDeposit}
      />
    </Box>
  );
}
