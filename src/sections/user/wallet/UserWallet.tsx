import { AppGrid } from '@/components/Grid';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { UserWalletMetamask } from '@/components/svgs/MypageWalletMetamask';
import {
  Box,
  Button,
  Divider,
  Hidden,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import React, { Fragment, useEffect } from 'react';
import * as Yup from 'yup';
import { IThemeCustom } from '../../theme/theme';
import { UserWalletHistoryMobile } from './UserWalletHistoryMobile';
import { UserWalletTable } from './UserWalletTable';
import { UserWalletToggle } from './UserWalletToggle';
import { InvestmentPopover } from './WalletInvestmentsPopover';
import { useAppSelector } from '@/redux/store';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { FormatUtil } from '@/utils/format';
import { MainUserContentTab } from '../styles/user-component-style';
import { GetTransactionsDto } from '@/dto/transaction-dto/transaction-dto';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useState } from 'react';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import {
  ITransactionBtn,
  NetworkTxStatus,
} from '@/dto/transaction-dto/transaction.enum';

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

const StackHeader = styled(Stack)(({ theme }) => ({
  padding: 24,
  gap: 40,
  flexDirection: 'column',
  [theme.breakpoints.down('sm')]: {
    padding: 0,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 24,
  } as SxProps,
}));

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

type SelectState = NetworkTxStatus | 'ALL';

export function UserWallet() {
  const [status, setStatus] = React.useState<SelectState>('ALL');
  const { usdtBalance } = useAppSelector(getWalletSlice);
  const [tab, setTab] = useState<string>(ITransactionBtn.ALL);

  const { transactions, paramsGetTransactions } =
    useAppSelector(getTransactionSlice);

  const query: GetTransactionsDto = {
    ...paramsGetTransactions,
    filterType: tab === ITransactionBtn.ALL ? '' : tab,
  };

  const { handleFilter, handleResetFilter } = useFetchTransaction(query);

  const t = useTranslations('index');

  const handleSubmitFilter = (data: any) => {};

  const formik = useFormik({
    initialValues: {
      sFrom: '' as any,
      sTo: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleSubmitFilter,
    onReset: handleResetFilter,
  });
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const handleChangeSelect = (event: SelectChangeEvent) => {
    console.log('event.target.value', event.target.value);
    setStatus(event.target.value as SelectState);
    handleFilter({
      ...paramsGetTransactions,
      status:
        event.target.value === 'ALL'
          ? ''
          : (event.target.value as NetworkTxStatus),
    });
  };

  useEffect(() => {
    Object.entries(transactions).length > 0 && formik.resetForm();
  }, [tab]);

  return (
    <MainUserContentTab>
      <WalletContainer maxWidth='xl'>
        <AppGrid container spacing={1}>
          <AppGrid xs={12} sm={7}>
            <CardWhiteShadow height='100%'>
              <StackHeader>
                <Stack gap={1}>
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
                    <Typography variant={'body2Semi' as any} component='p'>
                      {t('total_amount')}
                    </Typography>
                  </BoxTotal>
                </Stack>
                <Typography
                  variant={isSmDown ? 'h5' : ('h2' as any)}
                  component='span'
                >
                  <span style={{ color: '#1976d2' }}>
                    {FormatUtil.formatCurrency(usdtBalance)}{' '}
                  </span>
                  <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
                </Typography>
              </StackHeader>
            </CardWhiteShadow>
          </AppGrid>
          <AppGrid xs={12} sm={5}>
            <Stack gap={1} flexDirection='column'>
              <CardWhiteShadow>
                <Stack justifyContent='space-between'>
                  <Stack flexDirection='column'>
                    <LabelItemTop variant={'body' as any} component='span'>
                      {t('available')} (USDT)
                    </LabelItemTop>
                    <Typography
                      variant={'h4' as any}
                      color={'#1976d2'}
                      component='span'
                    >
                      50,000
                    </Typography>
                  </Stack>
                  <Button className='custom' variant='contained'>
                    {t('withdraw')}
                  </Button>
                </Stack>
              </CardWhiteShadow>
              <CardWhiteShadow>
                <Stack justifyContent='space-between'>
                  <Stack flexDirection='column'>
                    <LabelItemTop variant={'body' as any} component='span'>
                      {t('invest')} (USDT)
                    </LabelItemTop>
                    <Typography
                      variant={'h4' as any}
                      component='span'
                      color={'#1976d2'}
                    >
                      50,000
                    </Typography>
                  </Stack>
                  <InvestmentPopover />
                </Stack>
              </CardWhiteShadow>
            </Stack>
          </AppGrid>
        </AppGrid>
        <Hidden smDown>
          <CardWhiteShadow mt={1} sx={{ paddingY: 3 }}>
            <Stack gap={3} flexDirection='column'>
              <Typography variant={'h5' as any} component='span'>
                {t('history')}
              </Typography>
              <Stack justifyContent='space-between'>
                <AppToggle
                  width={400}
                  onChange={setTab}
                  defaultValue={ITransactionBtn.ALL}
                  data={{
                    ariaLabel: 'transaction tab toggle',
                    options: [
                      {
                        value: ITransactionBtn.ALL,
                        label: t('all'),
                      },
                      {
                        value: ITransactionBtn.BUY,
                        label: t('buy'),
                      },
                      {
                        value: ITransactionBtn.SELL,
                        label: t('sell'),
                      },
                      {
                        value: ITransactionBtn.APPROVE,
                        label: t('approve'),
                      },
                      {
                        value: ITransactionBtn.INVEST,
                        label: t('invest'),
                      },
                      {
                        value: ITransactionBtn.DIVEST,
                        label: t('divest'),
                      },
                    ],
                  }}
                />
                <Stack spacing={2}>
                  {/* <Stack spacing={1} width={230}>
                    <FormikInputDate
                      name='startDate'
                      placeholder={t('from')}
                      formik={formik}
                    />
                    <FormikInputDate
                      name='endDate'
                      placeholder={t('to')}
                      formik={formik}
                    />
                  </Stack> */}
                  <Select
                    sx={{
                      width: 222,
                    }}
                    value={status || 'ALL'}
                    onChange={handleChangeSelect}
                  >
                    <MenuItem value='ALL'>{t('all_status')}</MenuItem>
                    <MenuItem value={NetworkTxStatus.SUCCESS}>
                      {t('success')}
                    </MenuItem>
                    <MenuItem value={NetworkTxStatus.PENDING}>
                      {t('pending')}
                    </MenuItem>
                    <MenuItem value={NetworkTxStatus.FAIL}>
                      {t('fail')}
                    </MenuItem>
                  </Select>
                </Stack>
              </Stack>
            </Stack>
            <UserWalletTable params={query} />
          </CardWhiteShadow>
        </Hidden>
        {isSmDown && <UserWalletHistoryMobile />}
      </WalletContainer>
    </MainUserContentTab>
  );
}
