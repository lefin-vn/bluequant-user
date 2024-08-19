import { CardWhiteShadow } from '@/components/card/Card';
import { AppModal } from '@/components/modal/AppModal';
import { BotUserStatistics } from '@/dto/bot-dto/bot-dto';
import { useFetchBotTransaction } from '@/hooks/fetch/use-fetch-bot-transaction';
import { useVisible } from '@/hooks/use-visible';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { IThemeCustom } from '../../theme/theme';
import {
  BtnModalCancel,
  BtnModalSave,
  CapitalModalInput,
  ChipStatus,
  LabelAmount,
  LabelBalance,
  LabelModalInput,
  LabelMount,
  LabelNameBot,
  TitleAmount,
  TitleTotal,
} from '../styles/user-investment-mobile-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { AppPagination } from '@/components/Pagination';
import { AppBackdrop } from '@/components/AppBackdrop';

const LabelLastSevenDay = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title2Semi,
  marginTop: 12,
  marginBottom: 24,
})) as typeof Typography;
export function UserInvestmentMobile() {
  const t = useTranslations('index');
  const [status, setStatus] = React.useState('all');
  const [inputValueCapital, setInputValueCapital] = useState('');
  const { botTransactions, paramsGetBotTransaction } =
    useAppSelector(getBotSlice);
  const { handleFilter, handleChangePage } = useFetchBotTransaction(
    paramsGetBotTransaction
  );
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();

  const { usdtBalance } = useAppSelector(getWalletSlice);
  const [bot, setBot] = useState<BotUserStatistics>();
  const {
    open: withdraw,
    handleOpen: handleOpenWithdraw,
    handleClose: handleCloseWithdraw,
  } = useVisible();

  const {
    open: editCapital,
    handleOpen: handleOpenEditCapital,
    handleClose: handleCloseEditCapital,
  } = useVisible();

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as string);
    const status =
      event.target.value === 'all' ? '' : (event.target.value as any);
    handleFilter({
      ...paramsGetBotTransaction,
      status,
    });
  };
  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };

  const totalInvest = botTransactions.data?.reduce(
    (total, item) => total + Number(item.totalDeposit),
    0
  );

  const handleUpdateStatus = async (botId, value) => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTransaction(botId, {
        status: value,
      });
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'bot'));
      setIsLoading(false);
      dispatch(getBotTransactionStart(paramsGetBotTransaction));
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    }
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

  const handleWithdraw = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.withdraw(bot?.bot?.id, {
        amount: Number(inputValueCapital),
      });
      toast.success(t('withdraw_successfully'));
      setIsLoading(false);
      handleCloseWithdraw();
      dispatch(getBotTransactionStart(paramsGetBotTransaction));
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    } finally {
      setInputValueCapital('');
    }
  };

  const handleDepositOpen = (bot: BotUserStatistics) => {
    handleOpenEditCapital();
    setBot(bot);
  };

  const handleWithdrawOpen = (bot: BotUserStatistics) => {
    handleOpenWithdraw();
    setBot(bot);
  };
  return (
    <Box>
      <AppBackdrop isLoading={isLoading} />

      <CardWhiteShadow py={3}>
        <Stack flexDirection='column' gap={3}>
          <TitleTotal component='span'>{t('total_invest')}</TitleTotal>
          <LabelAmount>
            {FormatUtil.convertCurrency(totalInvest)} USDT
          </LabelAmount>
        </Stack>
      </CardWhiteShadow>
      <Typography mt={3} variant={'h5' as any}>
        {t('invest')}
      </Typography>
      <Stack marginTop={1.5}>
        <Select
          sx={{
            flex: 1,
          }}
          type='select'
          value={status}
          onChange={handleChangeSelectStatus}
          defaultValue='all'
        >
          <MenuItem value='all'>{t('all_status')}</MenuItem>
          <MenuItem value='Running'>{t('running')}</MenuItem>
          <MenuItem value='Stoped'>{t('stoped')}</MenuItem>
        </Select>
      </Stack>
      <Stack mt={3} gap={1.5} flexDirection='column'>
        {React.Children.toArray(
          botTransactions.data.map((item) => (
            <CardWhiteShadow borderRadius={0}>
              <Box>
                <Stack justifyContent='space-between'>
                  <Stack gap={0.4} flexDirection='column'>
                    <Typography variant={'body2Semi' as any} component='span'>
                      {item.bot?.name}
                    </Typography>
                    <Typography variant={'body2' as any} component='span'>
                      {`${t('last')} ${item.lastSevenDays}`}
                    </Typography>
                  </Stack>
                  <Stack gap={1.5} flexDirection='column'>
                    <TitleAmount>{`(USDT) ${item.totalDeposit}`}</TitleAmount>
                    <Box>
                      <ChipStatus label={item.status} className={item.status} />
                    </Box>
                  </Stack>
                </Stack>
                <LabelLastSevenDay
                  variant={'title2Semi' as any}
                  component='p'
                  color={Number(item.lastSevenDays) < 0 ? '#D2311B' : '#0F8A6F'}
                >
                  {Number(item.lastSevenDays) < 0
                    ? `-${Math.abs(Number(item.lastSevenDays))}%`
                    : `+${Math.abs(Number(item.lastSevenDays))}%`}
                </LabelLastSevenDay>
                <Stack gap={1.2}>
                  <RenderStatusContent
                    status={item.status}
                    handleOpenDeposit={() => handleDepositOpen(item)}
                    t={t}
                    handleUpdateStatus={(value) =>
                      handleUpdateStatus(item?.bot?.id, value)
                    }
                    handleOpenWithdraw={() => handleWithdrawOpen(item)}
                  />
                </Stack>
              </Box>
            </CardWhiteShadow>
          ))
        )}
        {!!botTransactions?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={botTransactions.meta.pageCount}
            page={botTransactions.meta.page + 1}
          />
        )}
      </Stack>
      <AppModal width={380} open={editCapital} onClose={handleCloseEditCapital}>
        <Box>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='p' align='center'>
              {t('deposit_val', { value: '' })}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>{bot?.bot?.name}</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('amount')}</LabelMount>
                  <LabelBalance>
                    {t('balance_val', { value: usdtBalance })}
                  </LabelBalance>
                </Stack>
                <Stack
                  borderRadius={1.5}
                  border='2px solid rgba(42, 133, 255, 0.25)'
                >
                  <LabelModalInput>USDT</LabelModalInput>
                  <CapitalModalInput
                    value={inputValueCapital}
                    onChange={handleChangeCapital}
                    type='number'
                  ></CapitalModalInput>
                </Stack>
              </Stack>
            </Stack>
            <Stack gap={2} justifyContent='center'>
              <BtnModalCancel onClick={handleCloseEditCapital}>
                {t('cancel')}
              </BtnModalCancel>
              <BtnModalSave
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
      <AppModal open={withdraw} onClose={handleCloseWithdraw}>
        <Box px={2}>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='p' align='center'>
              {t('withdraw')}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>{bot?.bot?.name}</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('amount')}</LabelMount>
                  <LabelBalance>
                    {t('balance_val', { value: bot?.totalDeposit })}
                  </LabelBalance>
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
              <BtnModalCancel variant='outlined' onClick={handleCloseWithdraw}>
                {t('cancel')}
              </BtnModalCancel>
              <BtnModalSave
                className='custom'
                variant='contained'
                disabled={!inputValueCapital}
                onClick={handleWithdraw}
              >
                {t('save')}
              </BtnModalSave>
            </Stack>
          </Stack>
        </Box>
      </AppModal>
    </Box>
  );
}
