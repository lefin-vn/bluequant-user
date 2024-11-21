import { NavigationLink } from '@/components/NavigationLink';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { IconArrowRightSvg } from '@/components/svgs/IconArrowRight';
import { IExchangeTYPE } from '@/dto/user-dto/user.enum';
import { getApiKeySlice } from '@/redux/slices/api-key-slice';
import {
  getUsdtExchangeStart,
  getWalletSlice,
} from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import AdbIcon from '@mui/icons-material/Adb';
import { Alert, Stack } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

type ValidateApiKeyProps = {
  exchangeType?: IExchangeTYPE;
};
export const ValidateApiKey = ({
  exchangeType = IExchangeTYPE.BINANCE,
}: ValidateApiKeyProps) => {
  const { apiKeyList } = useAppSelector(getApiKeySlice);
  const { isConnectExchange } = useAppSelector(getWalletSlice);
  const dispatch = useAppDispatch();

  const t = useTranslations('index');
  const apiKey = apiKeyList?.data?.find(
    (item) => item.exchangeType === exchangeType
  );

  useEffect(() => {
    if (apiKey && !isConnectExchange) {
      dispatch(getUsdtExchangeStart());
    }
  }, [apiKey]);

  if (!apiKey) {
    return (
      <Alert
        severity='warning'
        variant='filled'
        sx={{
          marginY: 1,
          borderRadius: '8px',
          '& .MuiAlert-icon': { alignItems: 'center' },
          '& .MuiAlert-message': { width: '100%' },
        }}
      >
        <Stack spacing={1} alignItems='center' justifyContent={'space-between'}>
          {`${t('there_is_no_api_available')} `}
          <NavigationLink
            href='/my-profile?tab=API&openCreate=true'
            style={{
              textDecoration: 'none',
              color: '#ffffff',
            }}
          >
            <Stack alignItems={'center'} gap={2}>
              <b>{t('create_new')}</b>
              <AppSvgIcon width={24} height={24} icon={<IconArrowRightSvg />} />
            </Stack>
          </NavigationLink>
        </Stack>
      </Alert>
    );
  }
  if (!isConnectExchange && isConnectExchange !== undefined) {
    return (
      <Alert
        color='error'
        variant='filled'
        icon={<AdbIcon />}
        sx={{
          marginY: 1,
          borderRadius: '8px',
        }}
      >
        {t('error_connect_exchange')}
      </Alert>
    );
  }
  return <></>;
};
