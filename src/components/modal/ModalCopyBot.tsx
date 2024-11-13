import { AppModal } from '@/components/modal/AppModal';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Alert,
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
import { AppSvgIcon } from '../icon/SvgIcon';
import { IconArrowRightSvg } from '../svgs/IconArrowRight';

import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { getBotListStart, getBotSlice } from '@/redux/slices/bot-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { FormatUtil } from '@/utils/format';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { NavigationLink } from '../NavigationLink';
import { useIntlRouter } from '@/navigation';
import { useConnectExchange } from '@/hooks/fetch/use-connect-exchange';
import AdbIcon from '@mui/icons-material/Adb';

const LabelRental = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const LabelApi = styled('div')(({ theme }) => ({
  marginTop: 12,
  fontSize: 14,
}));
const LabelAmount = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));
const LabelBalance = styled('div')(({ theme }) => ({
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
const BoxFour = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: 9,
  border: '1px solid #2A85FF',
  background: 'rgba(51, 106, 234, 0.1)',
  marginTop: 14,
  padding: '10px 12px ',
}));
const LabelThere = styled('div')(({ theme }) => ({
  fontSize: 14,
  // width: '100%',
}));
const LabelCreate = styled('div')(({ theme }) => ({
  fontSize: 14,
  // width: '100%',
  color: 'rgba(51, 106, 234, 1)',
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

const ButtonBack1 = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm1 = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
  background: '#7F8596 !important',
}));

export function ModalCopyBot({
  totalAlpha = 0,
  open,
  handleClose,
  bot,
  isOnDetail,
}: {
  totalAlpha: number;
  open: boolean;
  handleClose: () => void;
  bot: BotDto;
  isOnDetail?: boolean;
}) {
  const t = useTranslations('index');
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState<number>();
  const { usdtBalance, isConnectExchange } = useAppSelector(getWalletSlice);
  const { setBot } = useContext(ServerSideContext);
  const [checked, setChecked] = useState(false);
  const router = useIntlRouter();

  const dispatch = useAppDispatch();
  useConnectExchange();

  useEffect(() => {
    if (open && !isConnectExchange) {
      dispatch(getUsdtExchangeStart());
    }
  }, [open]);
  const handleRental = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.deposit(bot?.id, { amount });
      toast.success(t('deposit_successfully'));
      if (isOnDetail) {
        const res = await botRequest.getDetail(bot?.id as number);
        setBot && setBot(res);
      } else {
        router.push(`/bot/${bot?.slug}_${bot?.id}`);
      }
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
        <b> {t('copy_bot')}</b>
      </Typography>
      {/* <LabelRental>
        <b>{t('rental_period')}</b>
      </LabelRental>
      <Select
        MenuProps={{
          className: 'over-header app-select',
        }}
        sx={{
          marginTop: '6px',
        }}
        defaultValue={GetAlphaPStatisticsSort.all}
      >
        <MenuItem value={GetAlphaPStatisticsSort.all}>
          <b>Select Rental period</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
          <b>1 month</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topAum}>
          <b>3 months</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topPrice}>
          <b>6 months</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
          <b>1 year</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
          <b>Until you press stop</b>
        </MenuItem>
      </Select>
      <LabelApi>
        <b>{t('api_name')} </b>
      </LabelApi>
      <Select
        MenuProps={{
          className: 'over-header app-select',
        }}
        sx={{
          marginTop: '6px',
        }}
        defaultValue={GetAlphaPStatisticsSort.all}
        // disabled={!totalAlpha}
      >
        <MenuItem value={GetAlphaPStatisticsSort.all}>
          <b>Select API</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topReturns}>BBBB</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topAum}>CCCC</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topPrice}>DDD</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>E</MenuItem>
      </Select> */}
      <Stack justifyContent='space-between'>
        <LabelAmount>
          <b>{t('amount')}</b>
        </LabelAmount>
        <LabelBalance>
          {t('balance_val', {
            value: FormatUtil.formatCurrency(usdtBalance),
          })}
        </LabelBalance>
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
      <BoxFour>
        <Stack alignItems='center' justifyContent='space-between'>
          <LabelThere style={{ fontWeight: 'bold', textAlign: 'center' }}>
            {t('there_is_no_api_available')}
          </LabelThere>
          <Stack spacing={1} alignItems='center'>
            <LabelCreate>
              <b>{t('create_new')}</b>
            </LabelCreate>
            <AppSvgIcon width={24} height={24} icon={<IconArrowRightSvg />} />
          </Stack>
        </Stack>
      </BoxFour>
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
      <Box>
        {!isConnectExchange && (
          <Alert color='error' variant='filled' icon={<AdbIcon />}>
            {t('error_connect_exchange')}
          </Alert>
        )}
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
            onClick={handleRental}
            disabled={Number(amount) <= 0 || !checked}
          >
            {t('confirm_&_copy')}
          </ButtonConfirm>
        </Stack>
      </Box>
    </AppModal>
  );
}
