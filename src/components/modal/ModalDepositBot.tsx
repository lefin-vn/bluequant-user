import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import {
  BtnModalCancel,
  BtnModalSave,
  CapitalModalInput,
  LabelModalInput,
  LabelMount,
} from '@/sections/user/styles/user-investment-table-style';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { Alert, Avatar, Box, Stack, styled, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AppBackdrop } from '../AppBackdrop';
import { UserPnlChart } from '../chart/UserPnlChart';
import { AppModal } from './AppModal';
import { useConnectExchange } from '@/hooks/fetch/use-connect-exchange';
import AdbIcon from '@mui/icons-material/Adb';

const BoxBotName = styled(Stack)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  padding: '12px 16px',
}));

type ModalDepositBotProps = {
  open: boolean;
  handleClose: () => void;
  bot: BotDto;
  totalDeposit?: number;
  isOnProfile?: boolean;
};

export const ModalDepositBot = ({
  open,
  handleClose,
  bot,
  totalDeposit = 0,
  isOnProfile = false,
}: ModalDepositBotProps) => {
  const { setBot } = useContext(ServerSideContext);
  const [inputValueCapital, setInputValueCapital] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { usdtExchange, isConnectExchange } = useAppSelector(getWalletSlice);
  const dispatch = useAppDispatch();
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);
  const handleDeposit = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.deposit(bot?.id, {
        amount: Number(inputValueCapital),
      });
      toast.success(t('deposit_successfully'));
      handleClose();
      if (isOnProfile) {
        dispatch(getBotTransactionStart(paramsGetBotTransaction));
      } else {
        const res = await botRequest.getDetail(bot?.id as number);
        setBot && setBot(res);
      }
      dispatch(getUsdtExchangeStart());
    } catch (error: any) {
      toast.error(error.data.message);
    } finally {
      setIsLoading(false);
      setInputValueCapital('');
    }
  };
  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };
  const t = useTranslations('index');

  useConnectExchange();

  useEffect(() => {
    if (open && !isConnectExchange) {
      dispatch(getUsdtExchangeStart());
    }
  }, [open]);
  return (
    <AppModal open={open} onClose={handleClose} width={800}>
      <AppBackdrop isLoading={isLoading} />

      <Typography variant={'h5' as any} component='p' align='center' id='title'>
        {t('adjust_investment')}
      </Typography>
      <Box
        sx={{
          maxHeight: 'calc(100vh - 200px)',
          overflow: 'auto',
          paddingX: 2,
          mt: 2,
        }}
      >
        <Stack flexDirection='column' gap={3}>
          <BoxBotName spacing={2}>
            <Avatar
              src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
              sx={{
                width: 38,
                height: 38,
              }}
              alt='robot avatar'
            />
            <Typography fontSize={20} alignSelf={'center'}>
              <b>{bot?.name}</b>
            </Typography>
          </BoxBotName>
          <Stack flexDirection='column' gap={1.5}>
            <Stack justifyContent='space-between'>
              <LabelMount>{`${t('total_invest')}`}:</LabelMount>
              <Typography
                color={'rgb(25, 118, 210)'}
                fontWeight={700}
                fontSize={20}
              >
                {`${FormatUtil.formatCurrency(totalDeposit, 0)} `}
                <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
              </Typography>
            </Stack>
            <Stack justifyContent='space-between'>
              <LabelMount>{t('amount')}</LabelMount>
              <BalanceLabelValue balance={usdtExchange?.free || 0} />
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
          <UserPnlChart dataFilePath={bot?.pnlPath} />
        </Stack>
      </Box>
      <Box>
        {!isConnectExchange && (
          <Alert color='error' variant='filled' icon={<AdbIcon />}>
            {t('error_connect_exchange')}
          </Alert>
        )}
        <Stack mt={2} gap={2} justifyContent='center'>
          <BtnModalCancel variant='outlined' onClick={handleClose}>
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
      </Box>
    </AppModal>
  );
};
