import { AppModal } from '@/components/modal/AppModal';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { TransactionType } from '@/dto/transaction-dto/transaction-dto';
import { useVisible } from '@/hooks/use-visible';

import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppSelector } from '@/redux/store';
import { alphaAuthRequest } from '@/request/alpha.request';
import { BuyTokenContract } from '@/utils/contract/buy-token.contract';
import { ERC20Contract } from '@/utils/contract/erc20.contract';
import { FormatUtil } from '@/utils/format';
import {
  Box,
  Checkbox,
  CircularProgress,
  Divider,
  FormControlLabel,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import { MaxUint256, ethers, parseUnits } from 'ethers';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AppSvgIcon } from '../icon/SvgIcon';
import { UserWalletMetamask } from '../svgs/MypageWalletMetamask';
import { ModalBuyAlphaSuccessfully } from './ModalBuyAlphaSuccessfully';
import { toast } from 'react-toastify';
import { getUserSlice } from '@/redux/slices/user-slice';
import { GenerateUtil } from '@/utils/generate';
import { BuyAlphaStatus } from '@/dto/alpha-dto/upload';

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
  marginTop: 40,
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

const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 110,
}));

const ButtonCreateApi = styled(Button)(({ theme }) => ({
  width: 110,
}));

const buyNFTAddress = process.env.NEXT_PUBLIC_BUY_NFT_ADDRESS || '';
const usdtAddress = process.env.NEXT_PUBLIC_ERC20_TOKEN_ADDRESS || '';

export function ModalBuyAlpha({
  open,
  handleClose,
  alphaPerformance,
}: {
  open: boolean;
  handleClose: () => void;
  alphaPerformance?: AlphaPerformanceDto;
}) {
  const { wallet, usdtBalance } = useAppSelector(getWalletSlice);
  const [loadingBuyAlpha, setLoadingBuyAlpha] = useState(false);

  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);
  const [statusProcess, setStatusProcess] = useState<String>(
    GenerateUtil.pleaseMsg(t, BuyAlphaStatus.WAIT_ACCEPT_TRANSACTION)
  );

  const {
    open: visibleModalBuyAlphaSuccessfully,
    handleOpen: openModalBuyAlphaSuccessfully,
    handleClose: closeModalBuyAlphaSuccessfully,
  } = useVisible();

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
      });
    }
    return true;
  };

  const handleBuyAlpha = async () => {
    if (!myProfile) {
      toast.warning(GenerateUtil.pleaseMsg(t, 'connect_your_wallet'));

      handleClose();

      return;
    }

    try {
      setLoadingBuyAlpha(true);

      const isOkAllowance = await verifyAllowance(
        parseUnits(String(alphaPerformance?.currentPrice as any), 18)
      );

      if (!isOkAllowance) return;

      const response = await alphaAuthRequest.encodeBuyAlpha(
        alphaPerformance?.alpha?.id as number
      );

      const buyTokenContract = new BuyTokenContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );

      const receipt = await buyTokenContract.sendTransaction(
        response,
        buyNFTAddress,
        TransactionType.BUY_ALPHA,
        () => {
          setStatusProcess(
            GenerateUtil.pleaseMsg(t, BuyAlphaStatus.CONFIRM_ACCEPT_TRANSACTION)
          );
        }
      );
      handleClose();
      receipt && openModalBuyAlphaSuccessfully();
    } catch (e: any) {
      console.log('e: ', e);
    }
    setLoadingBuyAlpha(false);
  };

  return (
    <Box>
      <Box
        width={'100vw'}
        height={'100vh'}
        sx={{
          position: 'fixed',
          zIndex: 9999,
          display: loadingBuyAlpha ? 'flex' : 'none',
          top: 0,
          left: 0,
        }}
      ></Box>
      <AppModal open={open} onClose={handleClose}>
        {loadingBuyAlpha ? (
          <Stack
            justifyContent='center'
            alignItems='center'
            height='100%'
            minHeight={580}
            flexDirection={'column'}
          >
            <CircularProgress />
            <Typography variant='h6' sx={{ marginTop: 1 }}>
              {statusProcess}
            </Typography>
          </Stack>
        ) : (
          <>
            <TitleCreateApi>{t('buy_alpha')}</TitleCreateApi>
            <BodyName>
              <LabelAlphaName>
                <b>{alphaPerformance?.alpha?.name}</b>
              </LabelAlphaName>
              <Stack alignItems='center' spacing={1}>
                <img src='/images/background/avatar-default2.png' alt='' />
                <LabelCreatorName>
                  {alphaPerformance?.alpha?.creator?.name}
                </LabelCreatorName>
              </Stack>
            </BodyName>
            <Box sx={{ width: '100%', marginTop: '35px' }}>
              <Stack
                justifyContent={'space-between'}
                style={{ fontSize: '14px' }}
              >
                <div>
                  <b>{t('price')}</b>
                </div>
                <div style={{ marginTop: '12px' }}>
                  <b>{`${alphaPerformance?.currentPrice} USDT`}</b>
                </div>
              </Stack>
              <Stack
                justifyContent={'space-between'}
                style={{ fontSize: '14px' }}
              >
                <div>
                  <b>{t('service_fee')}</b>
                </div>
                <div>
                  <b>0.00</b>
                </div>
              </Stack>
              <Divider sx={{ marginY: '12px', borderColor: '#EFEFEF' }} />
              <Stack
                justifyContent={'space-between'}
                style={{ fontSize: '18px' }}
              >
                <div>
                  <b>{t('total')}</b>
                </div>
                <div>
                  <b>{`${alphaPerformance?.currentPrice} USDT`}</b>
                </div>
              </Stack>
            </Box>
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
                <div> {FormatUtil.ellipsisCenter(wallet as string, 6, 6)}</div>
              </Stack>
              <Divider sx={{ marginY: '12px', borderColor: '#EFEFEF' }} />
              <div style={{ textAlign: 'right' }}>
                <b>{`${usdtBalance} USDT`}</b>
              </div>
            </BodyMetamask>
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
              <ButtonCancel onClick={handleClose}>{t('cancel')}</ButtonCancel>
              <ButtonCreateApi
                className='custom'
                variant='contained'
                onClick={handleBuyAlpha}
              >
                {t('buy_alpha')}
              </ButtonCreateApi>
            </Stack>
          </>
        )}
      </AppModal>

      <ModalBuyAlphaSuccessfully
        handleClose={closeModalBuyAlphaSuccessfully}
        open={visibleModalBuyAlphaSuccessfully}
      />
    </Box>
  );
}
