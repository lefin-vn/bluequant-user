'use client';

import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { MetamaskLogoSvg } from '@/components/svgs/Metamask';
import { IntLink, useIntlRouter } from '@/navigation';
import { getAuthSlice } from '@/redux/slices/auth-slice';
import {
  WalletStatus,
  connectWallet,
  getWalletSlice,
  loadingWallet,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { HelperUtil } from '@/utils/helper';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import {
  Alert,
  Box,
  Button,
  Stack,
  Theme,
  Typography,
  buttonClasses,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { toast } from 'react-toastify';
import { IThemeCustom } from '../theme/theme';
import { useMetamaskListen } from '@/hooks/metamask/use-metamask-listen';
import { NavigationLink } from '@/components/NavigationLink';

const debounce = require('lodash.debounce');

const DescriptionConnectTypo = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const LabelPopularTypo = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body1Medium,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const BtnConnect = styled(Button)(({ theme }) => ({
  width: '100%',
  height: 56,
  borderRadius: 12,
  justifyContent: 'left',
  fontSize: 18,
  [`& .${buttonClasses.endIcon}`]: {
    display: 'block',
    width: '100%',
    textAlign: 'right',
  },
}));

const MetaMaskButton = styled(BtnConnect)(({ theme }) => ({
  borderColor: '#f5841f',
  color: '#f5841f',
}));

// const CoinBaseButton = styled(BtnConnect)(({ theme }) => ({
//   borderColor: '#0052FF',
//   color: '#0052FF',
//   marginTop: 12,
// }));

export default function LoginComponent() {
  const t = useTranslations('index');
  const router = useIntlRouter();
  const { redirectUrl } = useAppSelector(getWalletSlice);
  console.log(redirectUrl);
  const listen = useMetamaskListen();
  const toastErrorSupportNetwork = debounce(() => {
    toast.warning(t('error_un_support_network'), { position: 'bottom-center' });
  }, 200);

  const { status, isMetamaskInstalled, wallet } =
    useAppSelector(getWalletSlice);

  const { token, loadingSignMessage } = useAppSelector(getAuthSlice);

  const dispatch = useAppDispatch();

  const showInstallMetamask =
    status != WalletStatus.PAGE_NOT_LOADED && !isMetamaskInstalled;
  const showConnectButton =
    status != WalletStatus.PAGE_NOT_LOADED && isMetamaskInstalled && !wallet;

  const isConnected = HelperUtil.isConnectedWallet(status, wallet);

  const handleConnect = async () => {
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });

    if (chainId != Constants.supportChainId) {
      toastErrorSupportNetwork();
      return;
    }

    dispatch(loadingWallet());

    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    });

    if (accounts.length > 0) {
      dispatch(
        connectWallet({
          wallet: accounts[0],
          balance: '0',
          chainId,
        })
      );

      // we can register an event listener for changes to the users wallet
      listen();
    }
  };

  if (isConnected && token) {
    if (redirectUrl) {
      router.push(redirectUrl);
    } else {
      router.push('/');
    }
  }

  const isShowKeepExtensions =
    status !== WalletStatus.PAGE_NOT_LOADED &&
    (status === WalletStatus.LOADING || loadingSignMessage);

  const smDown = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
  return (
    <Stack
      sx={{ minHeight: '100vh' }}
      alignItems='center'
      justifyContent='center'
      direction='column'
      padding={smDown ? 2 : 0}
    >
      <Image
        src='/images/logo-horizontal.png'
        alt='logo-horizontal'
        width={170}
        height={40}
      />
      <Box sx={{ maxWidth: 420 }}>
        <Typography variant='h3' component='h1' mt={5}>
          {t('connect_your_wallet')}
        </Typography>
        <DescriptionConnectTypo component='p' mt={1}>
          {t('description_connect_wallet')}
        </DescriptionConnectTypo>
        {status != WalletStatus.LOADING && showInstallMetamask ? (
          <IntLink target='_blank' href='https://metamask.io/download'>
            {t('please_install_metamask')}
          </IntLink>
        ) : (
          <LabelPopularTypo variant='h3' component='h1' mb={1} mt={4}>
            {t('popular')}
          </LabelPopularTypo>
        )}
        {isShowKeepExtensions && (
          <Alert sx={{ mt: 2 }} severity='warning'>
            {t('keep_your_wallet_extensions')}
          </Alert>
        )}
        {showConnectButton && (
          <MetaMaskButton
            onClick={handleConnect}
            startIcon={
              <AppSvgIcon width={32} height={32} icon={<MetamaskLogoSvg />} />
            }
            endIcon={<ChevronRightIcon />}
            variant='outlined'
          >
            {t('metamask')}
          </MetaMaskButton>
        )}
        <NavigationLink
          href={'/'}
          style={{
            textDecoration: 'none',
            color: 'unset',
          }}
        >
          <Button
            variant='contained'
            className='custom'
            sx={{
              mt: 4,
              minWidth: '100px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <KeyboardBackspaceIcon sx={{ marginRight: '5px' }} />
            {t('back_to_home')}
          </Button>
        </NavigationLink>

        {/* <CoinBaseButton
          startIcon={
            <AppSvgIcon width={32} height={32} icon={<CoinBaseSvg />} />
          }
          endIcon={<ChevronRightIcon />}
          variant='outlined'
        >
          {t('coinbase')}
        </CoinBaseButton> */}
      </Box>
    </Stack>
  );
}
