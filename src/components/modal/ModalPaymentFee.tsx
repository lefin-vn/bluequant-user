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
import { ethers, MaxUint256, parseUnits } from 'ethers';
import { NestedKeyOf, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AppSvgIcon } from '../icon/SvgIcon';
import { UserWalletMetamask } from '../svgs/MypageWalletMetamask';
import { ValueBalanceCurrency } from '@/common/value-direction/ValueBalanceCurrency';
import { useVisible } from '@/hooks/use-visible';
import { ModalNotificationSuccessfully } from './ModalNotificationSuccessfully';
import { UserFeeDto } from '@/dto/user-fee/user-fee-dto';
import { ERC20Contract } from '@/utils/contract/erc20.contract';
import { botFeeAuth } from '@/request/bot-fee.request';
import { TransactionType } from '@/dto/transaction-dto/transaction.enum';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  marginTop: 0,
  fontSize: '24px',
  textAlign: 'center',
}));
const BodyName = styled(Box)(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: '12px 16px ',
  background: '#F4F4F4',
  marginTop: 8,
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
  billing,
}: {
  open: boolean;
  handleClose: () => void;
  billing: UserFeeDto;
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

  const verifyAllowance = async (price) => {
    const usdtContract = new ERC20Contract(
      new ethers.BrowserProvider(window.ethereum) as any,
      usdtAddress
    );

    const allowance = await usdtContract.getAllowance(
      wallet as any,
      buyNFTAddress
    );

    if (allowance < price) {
      return await usdtContract.approve({
        spender: buyNFTAddress,
        amount: MaxUint256,
        successMsg: t('success_approve'),
      });
    }
    return true;
  };

  const verifyBalance = async () => {
    try {
      setStatusProcess(PaymentFeeStatus.WAIT_LOADING);

      if (!NumUtil.isGreaterThanOrEqual(usdtBalance, billing?.fee)) {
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

      const isOkAllowance = await verifyAllowance(
        parseUnits(String(billing?.fee as any), 18)
      );

      if (!isOkAllowance) return;

      const response = await botFeeAuth.encodePaymentFee(billing?.id as number);

      const bqMarketContract = new BQMarketContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );

      const receipt = await bqMarketContract.sendTransaction(
        response,
        buyNFTAddress,
        TransactionType.PAYMENT_FEE,
        () => {
          setStatusProcess(PaymentFeeStatus.CONFIRM_ACCEPT_TRANSACTION);
        }
      );
      handleClose();
      receipt && openModalPaymentSuccessfully();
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
            <Box
              className='main-modal-content'
              sx={{
                mt: '0 !important',
              }}
            >
              <Box sx={{ width: '100%', marginTop: '8px' }}>
                <BodyName>
                  <Stack
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    sx={{ fontSize: '18px' }}
                  >
                    <b>{`${t('total_profit')} `}</b>
                    <ValueBalanceCurrency
                      value={Number(billing?.profit)}
                      fontSize={20}
                      color='rgb(15, 138, 111)'
                    />
                  </Stack>
                </BodyName>
                <Typography
                  sx={{ fontWeight: 600, mt: 2.5, mb: 1, fontSize: '18px' }}
                >{`${t('service_fee_detail')}`}</Typography>
                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_alpha')} (60%)`}</Typography>
                  <Typography>{`${NumUtil.multiply(billing?.fee, 0.6)} USDT`}</Typography>
                </Stack>

                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_platform')} (30%)`}</Typography>
                  <Typography>{`${NumUtil.multiply(billing?.fee, 0.3)}  USDT`}</Typography>
                </Stack>

                <Stack justifyContent={'space-between'}>
                  <Typography>{`${t('fee_bot')} (10%)`}</Typography>
                  <Typography>{`${NumUtil.multiply(billing?.fee, 0.1)} USDT`}</Typography>
                </Stack>
                <Divider sx={{ marginY: '12px', borderColor: '#EFEFEF' }} />
                <Stack
                  justifyContent={'space-between'}
                  style={{ fontSize: '18px' }}
                >
                  <b>{`${t('total_fee')} (20%)`}</b>
                  <ValueBalanceCurrency
                    value={Number(billing?.fee)}
                    fontSize={20}
                    color='rgb(210, 49, 27)'
                  />
                </Stack>
              </Box>
              <Typography fontSize={'18px'} sx={{ marginTop: 2.5 }}>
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
            </Box>

            <Stack
              justifyContent={'center'}
              spacing={2}
              style={{ marginTop: '12px' }}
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
