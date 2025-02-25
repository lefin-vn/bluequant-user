import { AppModal } from '@/components/modal/AppModal';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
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

import { ValidateApiKey } from '@/common/user/ValidateApiKey';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { useIntlRouter } from '@/navigation';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { NavigationLink } from '../NavigationLink';
import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';

const LabelAmount = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: 14,
  lineHeight: '24px',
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

const ButtonBack = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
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
  const { usdtExchange, isConnectExchange } = useAppSelector(getWalletSlice);
  const { setBot } = useContext(ServerSideContext);
  const [checked, setChecked] = useState(false);
  const router = useIntlRouter();

  const dispatch = useAppDispatch();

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
        <b> {t('copy_bot')}</b>
      </Typography>
      <Box className='main-modal-content'>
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
        defaultValue={AlphaSort.all}
      >
        <MenuItem value={AlphaSort.all}>
          <b>Select Rental period</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topReturns}>
          <b>1 month</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topAum}>
          <b>3 months</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topPrice}>
          <b>6 months</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topGeneratedFee}>
          <b>1 year</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topGeneratedFee}>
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
        defaultValue={AlphaSort.all}
        // disabled={!totalAlpha}
      >
        <MenuItem value={AlphaSort.all}>
          <b>Select API</b>
        </MenuItem>
        <MenuItem value={AlphaSort.topReturns}>BBBB</MenuItem>
        <MenuItem value={AlphaSort.topAum}>CCCC</MenuItem>
        <MenuItem value={AlphaSort.topPrice}>DDD</MenuItem>
        <MenuItem value={AlphaSort.topGeneratedFee}>E</MenuItem>
      </Select> */}

        <ValidateApiKey />
        <Stack justifyContent='space-between' mt={2}>
          <LabelAmount>{t('amount')}</LabelAmount>
          <BalanceLabelValue balance={usdtExchange?.free || 0} />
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
        {/* <BoxFour>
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
      </BoxFour> */}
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
              <div style={{ color: '#E45F35' }}> 12%</div>
              <div>{t('for_the_alpha_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}> 6%</div>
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
            onClick={handleRental}
            disabled={Number(amount) <= 0 || !checked || !isConnectExchange}
          >
            {t('confirm_&_copy')}
          </ButtonConfirm>
        </Stack>
      </Box>
    </AppModal>
  );
}
