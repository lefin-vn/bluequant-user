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
import React, { Fragment } from 'react';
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

export function UserWallet() {
  const [status, setStatus] = React.useState('Allstatus');
  const { usdtBalance } = useAppSelector(getWalletSlice);

  const t = useTranslations('index');

  const handleSubmitFilter = (data: any) => {};

  const handleResetFilter = (data: any) => {};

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
    setStatus(event.target.value as string);
  };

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
                  {FormatUtil.formatCurrency(usdtBalance)} USDT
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
                    <Typography variant={'h4' as any} component='span'>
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
                    <Typography variant={'h4' as any} component='span'>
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
                <UserWalletToggle width={400} />
                <Stack spacing={2}>
                  <Stack spacing={1} width={230}>
                    <FormikInputDate
                      name='sfrom'
                      placeholder={t('from')}
                      formik={formik}
                    />
                    <FormikInputDate
                      name='sTo'
                      placeholder={t('to')}
                      formik={formik}
                    />
                  </Stack>
                  <Select
                    sx={{
                      width: 222,
                    }}
                    value={status}
                    onChange={handleChangeSelect}
                    defaultValue='Allstatus'
                  >
                    <MenuItem value='Allstatus'>{t('all_status')}</MenuItem>
                    <MenuItem value='Success'>{t('success')}</MenuItem>
                    <MenuItem value='Pending'>{t('pending')}</MenuItem>
                    <MenuItem value='Cencel'>{t('cencel')}</MenuItem>
                  </Select>
                </Stack>
              </Stack>
            </Stack>
            <UserWalletTable />
          </CardWhiteShadow>
        </Hidden>
        {isSmDown && <UserWalletHistoryMobile />}
      </WalletContainer>
    </MainUserContentTab>
  );
}
