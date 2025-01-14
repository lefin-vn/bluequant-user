import { AppModal } from '@/components/modal/AppModal';
import {
  Avatar,
  Backdrop,
  Box,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  InputBase,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';
import { ValidateApiKey } from '@/common/user/ValidateApiKey';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { FormatUtil } from '@/utils/format';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { NavigationLink } from '../NavigationLink';
import { GenerateUtil } from '@/utils/generate';
import Constants from '@/utils/constant';

const LabelAmount = styled(Stack)(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));

const Box1 = styled('div')(({ theme }) => ({
  overflow: 'hidden',
  width: '100%',
  borderRadius: '6px',
  border: '1px solid #2A85FF',
  background: '#F4F4F4',
  marginTop: 12,
}));
const PlaceholderUsdt = styled(InputBase)(({ theme }) => ({
  width: '100%',
  '& input': { height: 36, borderRadius: 'unset', background: 'white' },
}));
const LabelUsdt = styled('div')(({ theme }) => ({
  fontSize: 14,
  borderRadius: '6px',
  background: '#F4F4F4',
  margin: 'auto',
  padding: '6px 13px ',
}));
const LabelThere = styled('div')(({ theme }) => ({
  fontSize: 14,
  width: '25%',
  fontWeight: 700,
}));

const ButtonBack = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
}));

const BoxBotName = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  marginTop: 24,
  padding: '12px 16px',
}));
const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 20,
}));

export function ModalRunBot({
  open,
  handleClose,
  bot,
  isOnDetail = false,
  totalInvest = 0,
}: {
  open: boolean;
  handleClose: () => void;
  bot: BotDto;
  isOnDetail?: boolean;
  totalInvest?: number;
}) {
  const t = useTranslations('index');
  const [amount, setAmount] = useState<number>();
  const [isLoading, setIsLoading] = useState(false);
  const { usdtExchange, isConnectExchange } = useAppSelector(getWalletSlice);
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);
  const { setBot } = useContext(ServerSideContext);
  const [checked, setChecked] = useState(false);
  const dispatch = useAppDispatch();

  const handleRunBot = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.deposit(bot?.id, { amount });
      toast.success(t('deposit_successfully'));

      if (isOnDetail) {
        const res = await botRequest.getDetail(bot?.id as number);
        setBot && setBot(res);
      } else {
        dispatch(getBotTransactionStart(paramsGetBotTransaction));
      }
      dispatch(getUsdtExchangeStart());
      setIsLoading(false);
      handleClose();
    } catch (e: any) {
      setIsLoading(false);
      await toast.error(e.data.message);
    } finally {
      setAmount(undefined);
    }
  };

  return (
    <AppModal open={open} onClose={handleClose}>
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <Stack justifyContent='center' alignItems='center' height='100vh'>
          <CircularProgress />
        </Stack>
      </Backdrop>
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center' }}
      >
        <b>{t('run_bot')}</b>
      </Typography>
      <Box className='main-modal-content'>
        <ValidateApiKey />
        <Stack justifyContent='space-between' flexDirection='column'>
          <Typography
            id='title'
            variant='h5'
            component='h1'
            style={{ textAlign: 'center' }}
          >
            <BoxBotName>
              <Stack alignItems='center' spacing={2}>
                <Avatar
                  src={
                    GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage
                  }
                  sx={{
                    width: 38,
                    height: 38,
                  }}
                  alt='robot avatar'
                />

                <LabelBotName>
                  <b>{GenerateUtil.generateBotName(bot)}</b>
                </LabelBotName>
              </Stack>
            </BoxBotName>
          </Typography>
          <LabelAmount>
            <LabelThere>{`${t('total_invest')}`}:</LabelThere>
            <Typography
              color={'rgb(25, 118, 210)'}
              fontWeight={700}
              fontSize={14}
            >
              {`${FormatUtil.formatCurrency(totalInvest) || 0} `}
              <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
            </Typography>
          </LabelAmount>
        </Stack>
        <Stack justifyContent='space-between'>
          <LabelAmount>
            <b> {t('Deposit_into_bot')}</b>
          </LabelAmount>
          <BalanceLabelValue
            balance={usdtExchange?.free || 0}
            sx={{
              marginTop: '24px',
            }}
          />
        </Stack>
        <Box1>
          <Stack>
            <LabelUsdt>USDT</LabelUsdt>
            <PlaceholderUsdt
              value={amount}
              onChange={(e) => setAmount(e.target.value as any)}
              type='number'
              placeholder='0.00'
            ></PlaceholderUsdt>
          </Stack>
        </Box1>
        <div style={{ marginTop: 48 }}>
          <b>{t('performance_fee_val', { value: 20 })}</b>
          <div>({t('only_if_positive_returns')})</div>
          <div style={{ marginTop: 12 }}>{t('in_which')}</div>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}> 2%</div>
              <div>{t('for_the_bot_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={0.5}>
              <div style={{ color: '#E45F35' }}> 16%</div>
              <div>{t('for_the_alpha_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}> 2%</div>
              <div>{t('for_bluequant_platform')}</div>
            </Stack>
          </Stack>
        </div>
        <FormControlLabel
          style={{
            marginTop: 24,
          }}
          control={
            <Checkbox checked={checked} onClick={() => setChecked(!checked)} />
          }
          label={
            <span>
              <span style={{ fontWeight: 'bold' }}>{t('i_agree_with')}</span>
              <NavigationLink
                href={`/term-policy`}
                target='_blank'
                style={{
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontWeight: 'bold', color: '#336AEA' }}>
                  {t('term_&_policy')}
                </span>
              </NavigationLink>
            </span>
          }
        ></FormControlLabel>
      </Box>
      <Box>
        <Stack
          justifyContent='center'
          alignItems='center'
          spacing={2}
          style={{ marginTop: 24 }}
        >
          <ButtonBack onClick={handleClose}>{t('back')}</ButtonBack>
          <ButtonConfirm
            className='custom'
            variant='contained'
            onClick={handleRunBot}
            disabled={!checked || !isConnectExchange}
          >
            {t('confirm')}
          </ButtonConfirm>
        </Stack>
      </Box>
    </AppModal>
  );
}
