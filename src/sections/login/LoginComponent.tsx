'use client';

import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { CoinBaseSvg } from '@/components/svgs/Coinbase';
import { MetamaskLogoSvg } from '@/components/svgs/Metamask';
import { LogoHorizontalSvg } from '@/components/svgs/LogoHorizontal';
import { useMetamaskListen } from '@/hooks/UseMetamaskListen';
import { useMetamaskPage } from '@/hooks/UseMetamaskPage';
import { Link, useRouter } from '@/navigation';
import {
  WalletStatus,
  connectWallet,
  getWalletSlice,
  loadingWallet,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Box,
  Button,
  Stack,
  Typography,
  buttonClasses,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { IThemeCustom } from '../theme/theme';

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

const CoinBaseButton = styled(BtnConnect)(({ theme }) => ({
  borderColor: '#0052FF',
  color: '#0052FF',
  marginTop: 12,
}));

export default function LoginComponent() {
  useMetamaskPage();
  const t = useTranslations('index');
  const router = useRouter();

  const { status, isMetamaskInstalled, wallet } =
    useAppSelector(getWalletSlice);
  const dispatch = useAppDispatch();

  const listen = useMetamaskListen();

  const showInstallMetamask =
    status != WalletStatus.PAGE_NOT_LOADED && !isMetamaskInstalled;
  const showConnectButton =
    status != WalletStatus.PAGE_NOT_LOADED && isMetamaskInstalled && !wallet;

  const isConnected =
    status != WalletStatus.PAGE_NOT_LOADED && typeof wallet === 'string';

  const handleConnect = async () => {
    dispatch(loadingWallet());
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts',
    });

    const chainId = await window.ethereum.request({ method: 'eth_chainId' });

    if (accounts.length > 0) {
      //   const balance = await window.ethereum!.request({
      //     method: 'eth_getBalance',
      //     params: [accounts[0], 'latest'],
      //   });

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

  if (isConnected) {
    router.push('/');
  }

  return (
    <Stack
      sx={{ minHeight: '100vh' }}
      alignItems='center'
      justifyContent='center'
      direction='column'
    >
      <AppSvgIcon width={202} height={40} icon={<LogoHorizontalSvg />} />
      <Box sx={{ maxWidth: 420 }}>
        <Typography variant='h3' component='h1' mt={5}>
          {t('title_connect_wallet')}
        </Typography>
        <DescriptionConnectTypo component='p' mt={1}>
          {t('description_connect_wallet')}
        </DescriptionConnectTypo>
        <LabelPopularTypo variant='h3' component='h1' mb={1} mt={4}>
          {t('label_popular')}
        </LabelPopularTypo>
        {showConnectButton && (
          <MetaMaskButton
            onClick={handleConnect}
            startIcon={
              <AppSvgIcon width={32} height={32} icon={<MetamaskLogoSvg />} />
            }
            endIcon={<ChevronRightIcon />}
            variant='outlined'
          >
            {t('button_metamask')}
          </MetaMaskButton>
        )}

        {status != WalletStatus.LOADING && showInstallMetamask && (
          <Link target='_blank' href='https://metamask.io/download'>
            {t('label_install_metamask')}
          </Link>
        )}
        <CoinBaseButton
          startIcon={
            <AppSvgIcon width={32} height={32} icon={<CoinBaseSvg />} />
          }
          endIcon={<ChevronRightIcon />}
          variant='outlined'
        >
          {t('button_coinbase')}
        </CoinBaseButton>
      </Box>
    </Stack>
  );
}
