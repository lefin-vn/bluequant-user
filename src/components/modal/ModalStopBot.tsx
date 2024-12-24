import { AppModal } from '@/components/modal/AppModal';
import {
  Avatar,
  Backdrop,
  Box,
  CircularProgress,
  Divider,
  Popover,
  popoverClasses,
  Stack,
  styled,
  SxProps,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

import { BalanceLabelValue } from '@/common/info/BalanceLabelValue';
import { PercentValue } from '@/common/info/PercentValue';
import { ValidateApiKey } from '@/common/user/ValidateApiKey';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AppSvgIcon } from '../icon/SvgIcon';
import { Info24Svg } from '../svgs/Info24';

const BoxBotName = styled(Stack)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  padding: '12px 16px',
}));
const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 20,
  alignSelf: 'center',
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

const PopoverInfoAnchor = styled(Popover)(({ theme }) => ({
  [`& .${popoverClasses.paper}`]: {
    width: 300,
    boxShadow: 'rgba(0, 0, 0, 0.2) 0px 6px 32px',
    borderRadius: 12,
    [`${theme.breakpoints.down('sm')}`]: {
      left: 'unset !important',
      right: 30,
    },
  } as SxProps,
}));

export interface IProfitBot {
  totalDeposit: number;
  totalBalance: number;
  profit: number;
  profitRate: number;
  totalFee: number;
  total: number;
}

export function ModalStopBot({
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
  const [isLoading, setIsLoading] = useState(false);
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);
  const { isConnectExchange } = useAppSelector(getWalletSlice);
  const [botProfit, setBotProfit] = useState<IProfitBot>();
  const { setBot } = useContext(ServerSideContext);
  const dispatch = useAppDispatch();
  const handleStop = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTransaction(bot?.id, {
        status: BotTransactionStatus.STOPPED,
      });
      toast.success(t('successfully_val', { value: 'stop' }));
      if (isOnDetail) {
        const res = await botRequest.getDetail(bot?.id as number);
        setBot && setBot(res);
      } else {
        dispatch(getBotTransactionStart(paramsGetBotTransaction));
      }
      setIsLoading(false);
      handleClose();
      dispatch(getUsdtExchangeStart());
    } catch (e: any) {
      setIsLoading(false);
      toast.error(e.data.message);
    }
  };

  useEffect(() => {
    if (!bot) return;
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await botAuthRequest.getProfit(bot?.id as number);
        setBotProfit(response);
      } catch (e: any) {
        console.log(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [bot?.id]);

  const OpenDrawer = (event: any) => {
    setOpenDrawer(event.currentTarget);
  };

  const handleCloseDrawer = () => {
    setOpenDrawer(null);
  };

  const [openAccountMenu, setOpenDrawer] = useState<HTMLButtonElement | null>(
    null
  );

  const openInfoAnchor = Boolean(openAccountMenu);

  const id = openInfoAnchor ? 'account-popover' : undefined;

  return (
    <AppModal open={open} onClose={handleClose} width={600}>
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center' }}
      >
        <b>{t('stop')}</b>
      </Typography>
      <Box className='main-content-modal'>
        <Backdrop
          sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={isLoading}
        >
          <Stack justifyContent='center' alignItems='center' height='100vh'>
            <CircularProgress />
          </Stack>
        </Backdrop>
        <ValidateApiKey />
        <Typography
          id='title'
          variant='h5'
          component='h1'
          style={{ textAlign: 'center' }}
        >
          <BoxBotName spacing={2}>
            <Avatar
              src={GenerateUtil.url(bot?.avatar) || Constants.defaultAlphaImage}
              sx={{
                width: 38,
                height: 38,
              }}
              alt='robot avatar'
            />
            <LabelBotName>
              <b>{bot?.name}</b>
            </LabelBotName>
          </BoxBotName>
        </Typography>

        <Stack
          flexDirection={'column'}
          gap={2}
          overflow={'auto'}
          maxHeight={'80vh'}
          mt={2}
        >
          <BalanceLabelValue
            balance={totalInvest}
            label={t('total_investment')}
            fontSizeLabel={18}
            fontSize={22}
            sx={{
              justifyContent: 'space-between',
            }}
          />
          <PercentValue
            sx={{
              justifyContent: 'space-between',
              mt: 2,
            }}
            label={t('estimated_profit')}
            value={botProfit?.profit || 0}
            fontSizeLabel={14}
            fontSize={18}
            type='USDT'
          />
          <PercentValue
            sx={{
              justifyContent: 'space-between',
            }}
            label={t('profit_rate')}
            value={botProfit?.profitRate || 0}
            fontSizeLabel={14}
            fontSize={18}
          />
          <Stack gap={1} alignItems={'center'} justifyContent={'space-between'}>
            <Stack alignItems={'center'}>
              <Typography
                component='span'
                sx={{
                  fontSize: 14,
                  mr: 1,
                }}
              >
                {t('total_transaction_fees')}
              </Typography>
              <AppSvgIcon
                onClick={OpenDrawer}
                height={24}
                width={24}
                icon={<Info24Svg />}
              />
            </Stack>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 18,
                color: 'rgb(25,118,210)',
              }}
            >
              {`${FormatUtil.formatCurrency(botProfit?.totalFee, 0, 2)} `}
              <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
            </Typography>
          </Stack>

          <Divider />
          <BalanceLabelValue
            sx={{
              justifyContent: 'space-between',
            }}
            label={t('total')}
            balance={botProfit?.total || 0}
            fontSizeLabel={18}
            fontSize={22}
          />
        </Stack>
      </Box>
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 24 }}
      >
        <ButtonBack onClick={handleClose}>{t('back')}</ButtonBack>
        <ButtonConfirm
          color='error'
          variant='contained'
          onClick={handleStop}
          disabled={!isConnectExchange}
        >
          {t('stop')}
        </ButtonConfirm>
      </Stack>
      <PopoverInfoAnchor
        id={id}
        className='over-header'
        open={openInfoAnchor}
        anchorEl={openAccountMenu}
        onClose={handleCloseDrawer}
        disableScrollLock
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ p: 1 }}>
          <Stack alignItems={'center'}>
            <div>{t('in_which')}</div>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>2%</div>
              <div>{t('for_the_bot_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={0.5}>
              <div style={{ color: '#E45F35' }}>16%</div>
              <div>{t('for_the_alpha_owner')}</div>
            </Stack>
          </Stack>
          <Stack alignItems={'center'}>
            <FiberManualRecordIcon
              style={{ height: '6px', color: '#E45F35' }}
            ></FiberManualRecordIcon>
            <Stack spacing={1.3}>
              <div style={{ color: '#E45F35' }}>2%</div>
              <div>{t('for_bluequant_platform')}</div>
            </Stack>
          </Stack>
        </Box>
      </PopoverInfoAnchor>
    </AppModal>
  );
}
