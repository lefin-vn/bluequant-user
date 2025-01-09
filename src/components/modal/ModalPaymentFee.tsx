'use client';
import { AppModal } from '@/components/modal/AppModal';
import { PaymentFeeStatus } from '@/dto/transaction-dto/transaction-dto';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { BQMarketContract } from '@/utils/contract/bq-market.contract';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { NumUtil } from '@/utils/number';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { ethers } from 'ethers';
import { NestedKeyOf, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AppSvgIcon } from '../icon/SvgIcon';
import { UserWalletMetamask } from '../svgs/MypageWalletMetamask';
import { ValueBalanceCurrency } from '@/common/value-direction/ValueBalanceCurrency';
import { useVisible } from '@/hooks/use-visible';
import { ModalNotificationSuccessfully } from './ModalNotificationSuccessfully';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  fontSize: '24px',
  textAlign: 'center',
}));
const BodyName = styled(Box)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: '12px 16px ',
  background: '#F4F4F4',
  marginTop: 24,
}));
const LabelAlphaName = styled('div')(({ theme }) => ({
  fontSize: '20px',
}));
const LabelCreatorName = styled('div')(({ theme }) => ({
  fontSize: '16px',
}));

const BodyMetamask = styled(Box)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: ' 16px',
  marginTop: 10,
  border: '1px solid #EFEFEF',
}));
const MetamaskBodyIcon = styled(Box)(({ theme }) => ({
  width: '40px',
  height: '40px',
  background: '#F5F5F5',
  borderRadius: '5px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const buyNFTAddress = process.env.NEXT_PUBLIC_BQ_MARKET_ADDRESS || '';
const usdtAddress = process.env.NEXT_PUBLIC_ERC20_TOKEN_ADDRESS || '';

export function ModalPaymentFee({
  open,
  handleClose,
  billing = {
    profit: 100,
    totalFee: 20,
    feeAlpha: 12,
    feeBot: 2,
    feePlatform: 6,
  },
}: {
  open: boolean;
  handleClose: () => void;
  billing?: any;
}) {
  const { wallet, usdtBalance } = useAppSelector(getWalletSlice);
  const t = useTranslations('index');

  const [statusProcess, setStatusProcess] = useState<
    PaymentFeeStatus | undefined
  >(undefined);

  const [errorLoadData, setErrorLoadData] = useState<
    NestedKeyOf<IntlMessages['index']>
  >('' as any);

  const {
    open: visibleModalPaymentSuccessfully,
    handleOpen: openModalPaymentSuccessfully,
    handleClose: closeModalPaymentSuccessfully,
  } = useVisible();

  useEffect(() => {
    setErrorLoadData('' as any);
    verifyBalance();
  }, [billing, usdtBalance]);

  const verifyBalance = async () => {
    try {
      setStatusProcess(PaymentFeeStatus.WAIT_LOADING);

      // const bqMarketContract = new BQMarketContract(
      //   new ethers.BrowserProvider(window.ethereum) as any,
      //   buyNFTAddress
      // );

      if (!NumUtil.isGreaterThanOrEqual(usdtBalance, billing.totalFee)) {
        setErrorLoadData('error_not_enough_balance_payment_fee');
      }
    } catch (e: any) {
      toast.error(e?.toString());
      handleClose();
    } finally {
      setStatusProcess(undefined);
    }
  };

  const handlePayment = async () => {
    try {
      setStatusProcess(PaymentFeeStatus.WAIT_ACCEPT_TRANSACTION);
      // todo

      openModalPaymentSuccessfully();
    } catch (e: any) {
      console.log('e: ', e);
    } finally {
      handleClose();
      setStatusProcess(undefined);
    }
  };

  return (
    <Box>
      <Box
        width={'100vw'}
        height={'100vh'}
        sx={{
          position: 'fixed',
          zIndex: 9999,
          display: !!statusProcess ? 'flex' : 'none',
          top: 0,
          left: 0,
        }}
      ></Box>
      <AppModal open={open} onClose={handleClose} sx={{ padding: '20px 6px' }}>
        <Box className='main-modal-content'>
          {!!statusProcess ? (
            <Stack
              justifyContent='center'
              alignItems='center'
              height='100%'
              minHeight={580}
              flexDirection={'column'}
            >
              <CircularProgress />
              <Typography variant='h6' sx={{ marginTop: 1 }}>
                {GenerateUtil.pleaseMsg(t, statusProcess as PaymentFeeStatus)}
              </Typography>
            </Stack>
          ) : (
            <>
              <TitleCreateApi>{t('payment_fee')}</TitleCreateApi>
              <Box sx={{ width: '100%', marginTop: '15px' }}>
                <BodyName>
                  <Stack
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    sx={{ fontSize: '18px' }}
                  >
                    <b>{`${t('total_profit')} `}</b>
                    <ValueBalanceCurrency
                      value={billing.profit}
                      fontSize={20}
                    />
                  </Stack>
                </BodyName>
                <Typography
                  sx={{ fontWeight: 600, mt: 2, mb: 1, fontSize: '18px' }}
                >{`${t('service_fee_detail')}`}</Typography>
                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_alpha')} (60%)`}</Typography>
                  <Typography>{`${billing.feeAlpha} USDT`}</Typography>
                </Stack>

                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_platform')} (30%)`}</Typography>
                  <Typography>{`${billing.feePlatform} USDT`}</Typography>
                </Stack>

                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_bot')} (10%)`}</Typography>
                  <Typography>{`${billing.feeBot} USDT`}</Typography>
                </Stack>
                <Divider sx={{ marginY: '12px', borderColor: '#EFEFEF' }} />
                <Stack
                  justifyContent={'space-between'}
                  style={{ fontSize: '18px' }}
                >
                  <b>{`${t('total_fee')} (20%)`}</b>
                  <ValueBalanceCurrency
                    value={billing.totalFee}
                    fontSize={20}
                  />
                </Stack>
              </Box>
              <Typography fontSize={'18px'} sx={{ marginTop: 2 }}>
                {t('payment_method')}
              </Typography>
              <BodyMetamask>
                <Stack alignItems={'center'} spacing={2}>
                  <MetamaskBodyIcon>
                    <AppSvgIcon
                      width={20}
                      height={17}
                      icon={<UserWalletMetamask />}
                    />
                  </MetamaskBodyIcon>
                  <div>{t('metamask')}</div>
                  <div>{FormatUtil.ellipsisCenter(wallet as string, 6, 6)}</div>
                </Stack>
                <Divider sx={{ marginY: '12px', borderColor: '#EFEFEF' }} />
                <div style={{ textAlign: 'right' }}>
                  <b>{`${usdtBalance} USDT`}</b>
                </div>
              </BodyMetamask>
              {errorLoadData && (
                <Alert severity='warning' variant='filled'>
                  {t(errorLoadData)}
                </Alert>
              )}
              <FormControlLabel
                style={{
                  marginTop: 25.5,
                }}
                control={<Checkbox defaultChecked />}
                label={
                  <span>
                    <span style={{ fontWeight: 'bold' }}>
                      {t('i_agree_with')}
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#336AEA' }}>
                      {t('term_&_policy')}
                    </span>
                  </span>
                }
              ></FormControlLabel>
              <Stack
                justifyContent={'center'}
                spacing={2}
                style={{ marginTop: '24px' }}
              >
                <Button sx={{ width: 110 }} onClick={handleClose}>
                  {t('cancel')}
                </Button>
                {!errorLoadData && (
                  <Button
                    sx={{ width: 110 }}
                    className='custom'
                    variant='contained'
                    onClick={handlePayment}
                  >
                    {t('payment_val', { value: '' })}
                  </Button>
                )}
              </Stack>
            </>
          )}
        </Box>
      </AppModal>
      <ModalNotificationSuccessfully
        handleClose={closeModalPaymentSuccessfully}
        open={visibleModalPaymentSuccessfully}
        title={t('payment_successfully')}
        textBack={t('close')}
      />
    </Box>
  );
}
