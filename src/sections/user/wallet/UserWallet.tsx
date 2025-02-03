import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { UserWalletMetamask } from '@/components/svgs/MypageWalletMetamask';
import { NetworkTxStatus } from '@/dto/transaction-dto/transaction.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { getUserSlice, getUserStatisticStart } from '@/redux/slices/user-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import {
  Box,
  Button,
  Divider,
  SelectChangeEvent,
  Stack,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { MainUserContentTab } from '../styles/user-component-style';
import { TransactionSelectStatus } from './TransactionSelectStatus';
import { TransactionSelectType } from './TransactionSelectType';
import { UserWalletTable } from './UserWalletTable';

const LabelItemTop = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const BoxTotal = styled(Box)(({ theme }) => ({
  gap: '12px',
  display: 'flex',
  marginX: '12px',
  alignSelf: 'center',
  alignItems: 'center',
}));

const LabelAmount = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

const WalletContainer = styled(Box)(({ theme }) => ({
  paddingBottom: 60,
  [theme.breakpoints.down('sm')]: {
    paddingLeft: 0,
    paddingRight: 0,
  } as SxProps,
}));

const CardWhiteShadow = styled(Box)(({ theme }) => ({
  background: '#ffffff',
  padding: 16,
  borderRadius: 8,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
}));

export function UserWallet({ userInfo }: { userInfo: UserDto }) {
  const { usdtBalance } = useAppSelector(getWalletSlice);
  const { statistic } = useAppSelector(getUserSlice);
  const dispatch = useAppDispatch();

  const { paramsGetTransactions } = useAppSelector(getTransactionSlice);

  const { handleFilter } = useFetchTransaction({
    userId: userInfo.id,
  });

  const t = useTranslations('index');

  useEffect(() => {
    !statistic?.id &&
      userInfo.id &&
      dispatch(getUserStatisticStart({ id: userInfo.id }));
  }, [statistic?.id, userInfo.id]);

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const handleChangeStatus = (event: SelectChangeEvent) => {
    // setStatus(event.target.value as SelectState);
    handleFilter({
      ...paramsGetTransactions,
      status:
        event.target.value === 'ALL'
          ? ''
          : (event.target.value as NetworkTxStatus),
    });
  };
  const handleChangeType = (event: SelectChangeEvent) => {
    const history = event.target.value;
    // setHistory(event.target.value);
    handleFilter({
      ...paramsGetTransactions,
      type: history === 'ALL' ? '' : history,
    });
  };

  const addBuyToken = async () => {
    try {
      // wasAdded is a boolean. Like any RPC method, an error may be thrown.
      await (window as any).ethereum.request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC20', // Initially only supports ERC20, but eventually more!
          options: {
            address: process.env.NEXT_PUBLIC_ERC20_TOKEN_ADDRESS, // The address that the token is at.
            image: process.env.NEXT_PUBLIC_ERC20_TOKEN_URL, // A string url of the token logo
          },
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <MainUserContentTab>
      <WalletContainer maxWidth='xl'>
        <AppGrid container spacing={1}>
          <AppGrid xs={12}>
            <CardWhiteShadow height='100%'>
              <Stack
                gap={1}
                alignItems='center'
                justifyContent='space-between'
                width='100%'
              >
                {isSmDown ? (
                  <Stack p={0.4} gap={1} flexDirection='column' width='100%'>
                    <Stack alignItems='center' justifyContent='space-between'>
                      <Stack alignItems='center'>
                        <LabelAmount
                          variant={'body' as any}
                          component='span'
                          sx={{ marginRight: '7px' }}
                        >
                          {t('total_amount')}
                        </LabelAmount>
                        <AppSvgIcon
                          width={20}
                          height={18}
                          icon={<UserWalletMetamask />}
                          sx={{ marginLeft: '3px' }}
                        />
                      </Stack>
                    </Stack>
                    <Typography
                      variant={isSmDown ? 'h5' : ('h3' as any)}
                      component='span'
                    >
                      <span style={{ color: '#1976d2' }}>
                        {FormatUtil.formatCurrency(usdtBalance, 0)}
                      </span>
                      <span
                        style={{
                          color: 'rgb(69,100,132)',
                          marginLeft: '4px',
                        }}
                      >
                        USDT
                      </span>
                    </Typography>
                    <Button
                      variant='contained'
                      className='custom'
                      onClick={addBuyToken}
                      sx={{ width: '200px' }}
                    >
                      {t('view_on_metamask')}
                    </Button>
                  </Stack>
                ) : (
                  <>
                    <Stack alignItems='center' p={0.4} gap={1}>
                      <LabelAmount variant={'body' as any} component='span'>
                        {t('total_amount')}
                      </LabelAmount>
                      <BoxTotal>
                        <AppSvgIcon
                          width={20}
                          height={18}
                          icon={<UserWalletMetamask />}
                        />
                        <Divider orientation='vertical' flexItem />
                        <Typography
                          variant={isSmDown ? 'h5' : ('h3' as any)}
                          component='span'
                        >
                          <span style={{ color: '#1976d2' }}>
                            {FormatUtil.formatCurrency(usdtBalance, 0)}
                          </span>
                          {isSmDown && <br />}
                          <span
                            style={{
                              color: 'rgb(69,100,132)',
                              marginLeft: '3px',
                            }}
                          >
                            USDT
                          </span>
                        </Typography>
                      </BoxTotal>
                    </Stack>
                    <Button
                      variant='contained'
                      className='custom'
                      onClick={addBuyToken}
                    >
                      {t('view_on_metamask')}
                    </Button>
                  </>
                )}
              </Stack>
            </CardWhiteShadow>
          </AppGrid>
        </AppGrid>
        <CardWhiteShadow mt={1} sx={{ paddingY: 3 }}>
          <Stack gap={3} flexDirection='column'>
            <Typography variant={'h5' as any} component='span'>
              {t('history')}
            </Typography>
            <Stack gap={1.5}>
              <TransactionSelectType onChange={handleChangeType} />
              <TransactionSelectStatus
                sx={{ width: 222 }}
                onChange={handleChangeStatus}
              />
            </Stack>
          </Stack>
          <UserWalletTable userId={userInfo.id} />
        </CardWhiteShadow>
        {/* {isSmDown && (
          <UserWalletHistoryMobile
            onChangeType={handleChangeType}
            onChangeStatus={handleChangeStatus}
          />
        )} */}
      </WalletContainer>
    </MainUserContentTab>
  );
}
