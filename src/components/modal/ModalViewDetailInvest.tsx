import { ValidateApiKey } from '@/common/user/ValidateApiKey';
import { AppModal } from '@/components/modal/AppModal';
import { ServerSideContext } from '@/context/ServerSideContext';
import { BotTransactionDetailDto } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botUserStatisticRequest } from '@/request/bot-user-statistic.request';
import { botAuthRequest, botRequest } from '@/request/bot.request';
import {
  ChipStatus,
  TitleTotal,
} from '@/sections/user/styles/user-investment-mobile-style';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { NumUtil } from '@/utils/number';
import {
  Avatar,
  Box,
  CircularProgress,
  Divider,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { CustomTooltip } from '../card/AlphaCard/CustomTooltip';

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
const BodyMetamask = styled(Box)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: ' 16px',
  border: '1px solid #dcdcdc',
}));

const CurrencyAmount = ({ money, color = '', sign = false }) => {
  const checkValue = (value) => value <= 0;
  return (
    <Stack justifyContent='flex-end' alignItems='center'>
      {sign && !checkValue(money) && (
        <Typography color='#0F8A6F' fontWeight={600}>
          {checkValue(money) ? '-' : '+'}
        </Typography>
      )}
      <Typography
        sx={{
          color: color ? color : 'rgb(25, 118, 210)',
          fontWeight: 600,
          fontSize: '18px',
        }}
      >
        {`${FormatUtil.formatCurrency(money, 0)} `}
      </Typography>
      <Typography
        sx={{
          fontWeight: 600,
          color: 'rgb(69, 100, 132)',
          marginLeft: '3px',
          fontSize: '16px',
        }}
      >
        USDT
      </Typography>
    </Stack>
  );
};
export function ModalViewDetailInvest({
  open,
  handleClose,
  isOnDetail = false,
  data,
}: {
  open: boolean;
  handleClose: () => void;
  data: any;
  isOnDetail?: boolean;
}) {
  const [botTransactionDetail, setBotTransactionDetail] =
    useState<BotTransactionDetailDto>();
  const [isLoading, setIsLoading] = useState(false);
  const { myProfile } = useAppSelector(getUserSlice);
  const { paramsGetBotTransaction } = useAppSelector(getBotSlice);
  const { isConnectExchange } = useAppSelector(getWalletSlice);
  const { setBot } = useContext(ServerSideContext);
  const dispatch = useAppDispatch();
  const t = useTranslations('index');
  const monthFeeStatistic = botTransactionDetail?.currentMonthFeeStatistic;
  const total =
    Number(monthFeeStatistic?.feePlatform) +
    Number(monthFeeStatistic?.feeBot) +
    Number(monthFeeStatistic?.totalFeeAlpha);
  const earning = Number(monthFeeStatistic?.totalProfit) - total;
  const objStatistic = {
    totalProfit:
      Number(monthFeeStatistic?.totalProfit) > 0
        ? monthFeeStatistic?.totalProfit
        : 0,
    feeBot:
      Number(monthFeeStatistic?.totalProfit) > 0
        ? monthFeeStatistic?.feeBot
        : 0,
    feePlatform:
      Number(monthFeeStatistic?.totalProfit) > 0
        ? monthFeeStatistic?.feePlatform
        : 0,
    totalFeeAlpha:
      Number(monthFeeStatistic?.totalProfit) > 0
        ? monthFeeStatistic?.totalFeeAlpha
        : 0,
    total: Number(monthFeeStatistic?.totalProfit) > 0 ? total : 0,
    earning: Number(monthFeeStatistic?.totalProfit) > 0 ? earning : 0,
  };
  const handleStop = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTransaction(data?.id, {
        status: BotTransactionStatus.STOPPED,
      });
      toast.success(t('successfully_val', { value: 'stop' }));
      if (isOnDetail) {
        const res = await botRequest.getDetail(data?.id as number);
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
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await botUserStatisticRequest.getBotTransactionDetail({
          botId: data?.id as number,
          userId: myProfile?.id,
        });
        setBotTransactionDetail(response);
      } catch (e: any) {
        console.log(e);
      } finally {
        setIsLoading(false);
      }
    };
    open && fetchData();
  }, [data, open]);
  return (
    <AppModal
      open={open}
      onClose={handleClose}
      width={600}
      sx={{ padding: '20px 1px' }}
    >
      <Box className='main-modal-content'>
        <ValidateApiKey />
        <Typography
          id='title'
          variant='h5'
          component='h1'
          style={{ textAlign: 'center', padding: '0px 12px 12px' }}
        >
          <BoxBotName spacing={2}>
            <Avatar
              src={
                GenerateUtil.url(data?.avatar) || Constants.defaultAlphaImage
              }
              sx={{
                width: 38,
                height: 38,
              }}
              alt='robot avatar'
            />
            <LabelBotName>
              <b>{GenerateUtil.generateBotName(data)}</b>
            </LabelBotName>
          </BoxBotName>
        </Typography>
        {isLoading ? (
          <Box
            sx={{
              flexDirection: 'column',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: { xs: 100, sm: 350 },
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box>
              <Stack flexDirection={'column'} gap={2} mt={2}>
                <Stack justifyContent='space-between' alignItems='center'>
                  <TitleTotal component='span' fontSize={18}>
                    {`${t('investment')}: `}
                  </TitleTotal>
                  <Stack flexDirection='column' textAlign='right'>
                    <CurrencyAmount
                      money={botTransactionDetail?.totalDeposit}
                    />
                    <Stack justifyContent='flex-end' alignItems='flex-end'>
                      <CustomTooltip title='Amount used'>
                        <Typography
                          sx={{
                            cursor: 'pointer',
                            fontSize: '17px',
                            color: 'purple',
                            fontWeight: 600,
                          }}
                        >
                          {`${FormatUtil.formatCurrency(botTransactionDetail?.totalTrade, 0)} `}
                        </Typography>
                      </CustomTooltip>
                      <span
                        style={{
                          color: 'rgb(69,100,132)',
                          fontSize: '15px',
                          marginLeft: '5px',
                        }}
                      >
                        {`(${NumUtil.percentage(botTransactionDetail?.totalTrade, botTransactionDetail?.totalDeposit)}%)`}
                      </span>
                    </Stack>
                  </Stack>
                </Stack>
                <Stack justifyContent='space-between'>
                  <TitleTotal
                    component='span'
                    fontSize={18}
                  >{`${t('last_run')}: `}</TitleTotal>
                  <Typography fontSize={18}>
                    {FormatUtil.formatDate(
                      botTransactionDetail?.lastDateRun as string,
                      Constants.formatDateTime
                    )}
                  </Typography>
                </Stack>
                <Stack justifyContent='space-between'>
                  <TitleTotal
                    component='span'
                    fontSize={18}
                  >{`${t('status')}: `}</TitleTotal>
                  <ChipStatus
                    label={botTransactionDetail?.status}
                    className={botTransactionDetail?.status}
                  />
                </Stack>
                <Stack justifyContent='space-between'>
                  <TitleTotal
                    component='span'
                    fontSize={18}
                  >{`PNL: `}</TitleTotal>
                  <Typography
                    variant={'body2Semi' as any}
                    fontSize={18}
                    color={
                      Number(botTransactionDetail?.tradeInfo?.profit) < 0
                        ? '#D2311B'
                        : '#0F8A6F'
                    }
                  >
                    {`${Number(botTransactionDetail?.tradeInfo?.profit) < 0 ? '' : '+'}${FormatUtil.formatCurrency(botTransactionDetail?.tradeInfo?.profit, 0)} USDT`}
                  </Typography>
                </Stack>
                <Stack justifyContent='space-between'>
                  <TitleTotal
                    component='span'
                    fontSize={18}
                  >{`${t('profit_rate')}: `}</TitleTotal>
                  <Typography
                    variant={'body2Semi' as any}
                    fontSize={18}
                    color={
                      Number(botTransactionDetail?.tradeInfo?.profit) < 0
                        ? '#D2311B'
                        : '#0F8A6F'
                    }
                  >
                    {`${FormatUtil.formatCurrency(botTransactionDetail?.tradeInfo?.profitRate, 0, 2)} %`}
                  </Typography>
                </Stack>

                <Typography
                  align='center'
                  sx={{ fontWeight: 'bold', fontSize: '20px' }}
                >
                  {t('statistic_month')}
                </Typography>
                <BodyMetamask>
                  <Stack justifyContent='space-between' mb={1}>
                    <Stack spacing={1.3}>
                      <div style={{ fontWeight: 500 }}>
                        {t('total_profit')}:
                      </div>
                    </Stack>
                    <CurrencyAmount
                      money={objStatistic?.totalProfit}
                      color={
                        Number(monthFeeStatistic?.totalProfit) >= 0
                          ? '#0F8A6F'
                          : 'red'
                      }
                      sign
                    />
                  </Stack>
                  <Stack justifyContent='space-between' mb={1}>
                    <Stack spacing={1.3}>
                      <div style={{ color: '#E45F35' }}>2%</div>
                      <div style={{ fontWeight: 500 }}>
                        {t('for_the_bot_owner')}:
                      </div>
                    </Stack>
                    <CurrencyAmount money={objStatistic?.feeBot} />
                  </Stack>
                  <Stack justifyContent='space-between' mb={1}>
                    <Stack spacing={0.5}>
                      <div style={{ color: '#E45F35' }}>12%</div>
                      <div style={{ fontWeight: 500 }}>
                        {t('for_the_alpha_owner')}:
                      </div>
                    </Stack>
                    <CurrencyAmount money={objStatistic?.totalFeeAlpha} />
                  </Stack>
                  <Stack justifyContent='space-between' mb={1}>
                    <Stack spacing={1.3}>
                      <div style={{ color: '#E45F35' }}>6%</div>
                      <div style={{ fontWeight: 500 }}>
                        {t('for_bluequant_platform')}:
                      </div>
                    </Stack>
                    <CurrencyAmount money={objStatistic?.feePlatform} />
                  </Stack>
                  <Divider />
                  <Stack justifyContent='space-between' mb={1} mt={2}>
                    <Stack spacing={1.3} fontSize={18} fontWeight={600}>
                      <div style={{ color: '#E45F35' }}>20%</div>
                      <div style={{ fontWeight: 600 }}>
                        {t('performance_fees')}:
                      </div>
                    </Stack>
                    <CurrencyAmount money={objStatistic?.total} color='red' />
                  </Stack>
                  <BodyMetamask
                    sx={{ padding: '9px', backgroundColor: '#eec3725e' }}
                  >
                    <Stack justifyContent='space-between'>
                      <Stack spacing={1.3}>
                        <div style={{ fontWeight: 600, fontSize: '18px' }}>
                          {t('earnings')}:
                        </div>
                      </Stack>
                      <CurrencyAmount
                        money={objStatistic?.earning}
                        color='#0F8A6F'
                        sign
                      />
                    </Stack>
                  </BodyMetamask>
                </BodyMetamask>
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
          </>
        )}
      </Box>
    </AppModal>
  );
}
