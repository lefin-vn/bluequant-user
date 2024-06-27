import { AppModal } from '@/components/modal/AppModal';
import { AlphaPerformanceDto } from '@/dto/alpha-dto/alpha-dto';
import { useVisible } from '@/hooks/UseVisible';
import {
  clearNotification,
  getAlphaPStatsError,
  getAlphaSlice,
  getEncodeByAlpha,
} from '@/redux/slices/alpha-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { alphaAuthRequest } from '@/request/alpha.request';
import { BuyTokenContract } from '@/utils/contract/buy-token.contract';
import { ERC20Contract } from '@/utils/contract/erc20.contract';
import { FormatUtil } from '@/utils/format';
import {
  Box,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import { MaxUint256, ethers, parseUnits } from 'ethers';
import { useTranslations } from 'next-intl';
import { AppSvgIcon } from '../icon/SvgIcon';
import { UserWalletMetamask } from '../svgs/MypageWalletMetamask';
import { ModalBuyAlphaSuccessfully } from './ModalBuyAlphaSuccessfully';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  fontSize: '24px',
  textAlign: 'center',
}));
const Box1 = styled('div')(({ theme }) => ({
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
const Box2 = styled('div')(({ theme }) => ({
  width: '100%',
  marginTop: 35,
}));
const Box3 = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  padding: ' 16px',
  marginTop: 40,
  border: '1px solid #EFEFEF',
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
  const {
    encodeBuyAlpha,
    updateSuccess,
    errorMessage,
    loadingGetAlphaPStatsList,
  } = useAppSelector(getAlphaSlice);

  const dispatch = useAppDispatch();
  const t = useTranslations('index');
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
      await usdtContract.approve(buyNFTAddress, MaxUint256, null);
    }
  };

  const handleBuyAlpha = async () => {
    try {
      await dispatch(getEncodeByAlpha(alphaPerformance?.alpha?.id as number));

      await verifyAllowance(
        parseUnits(String(alphaPerformance?.currentPrice as any), 18)
      );

      const response = await alphaAuthRequest.encodeBuyAlpha(
        alphaPerformance?.alpha?.id as number
      );

      const buyTokenContract = new BuyTokenContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );

      await buyTokenContract.sendTransaction(
        response,
        buyNFTAddress,
        handleResponseBuyAlpha
      );

      dispatch(clearNotification());
    } catch (e: any) {
      console.log('e: ', e);
      dispatch(getAlphaPStatsError(e));
    }
  };

  // useEffect(() => {
  //   dispatch(clearNotification());
  // }, [open]);

  // useEffect(() => {
  //   updateSuccess && handleClose();
  //   updateSuccess && openModalBuyAlphaSuccessfully();
  // }, [updateSuccess]);

  const handleResponseBuyAlpha = (e, data) => {
    console.log('handleResponseE', e);
    console.log('handleResponseData', data);
  };

  return (
    <Box>
      <AppModal open={open} onClose={handleClose}>
        {loadingGetAlphaPStatsList ? (
          <Stack
            justifyContent='center'
            alignItems='center'
            height='100%'
            minHeight={580}
          >
            <CircularProgress />
          </Stack>
        ) : (
          <>
            <TitleCreateApi>{t('buy_alpha')}</TitleCreateApi>
            <Box1>
              <LabelAlphaName>
                <b>{alphaPerformance?.alpha?.name}</b>
              </LabelAlphaName>
              <Stack alignItems='center' spacing={1}>
                <img src='/images/background/avatar-default2.png' alt='' />
                <LabelCreatorName>
                  {alphaPerformance?.alpha?.creator?.name}
                </LabelCreatorName>
              </Stack>
            </Box1>
            <Box2>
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
              <div
                style={{
                  borderBottom: '1px solid #EFEFEF',
                  margin: '12px 0',
                }}
              ></div>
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
            </Box2>
            <Box3>
              <Stack alignItems={'center'} spacing={2}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    background: '#F5F5F5',
                    borderRadius: '5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AppSvgIcon
                    width={20}
                    height={17}
                    icon={<UserWalletMetamask />}
                  />
                </div>
                <div>{t('metamask')}</div>
                <div> {FormatUtil.ellipsisCenter(wallet as string, 6, 6)}</div>
              </Stack>
              <div
                style={{
                  borderBottom: '1px solid #EFEFEF',
                  margin: '12px 0',
                }}
              ></div>
              <div style={{ textAlign: 'right' }}>
                <b>{`${usdtBalance} USDT`}</b>
              </div>
            </Box3>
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
