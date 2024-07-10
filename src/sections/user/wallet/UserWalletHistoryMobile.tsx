import { CardWhiteShadow } from '@/components/card/Card';
import { ChipAlphaStatus } from '@/components/chip/AppChip';
import { FormikInputDate } from '@/components/formik/FormikInputDate';
import { ListWalletData } from '@/data/my-page-wallet-data';
import {
  Box,
  Divider,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import * as Yup from 'yup';
import { IThemeCustom } from '../../theme/theme';
import { NetworkTxStatus } from '@/dto/transaction-dto/transaction.enum';

const TitleAmount = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
  textAlign: 'end',
}));
const DividerWallet = styled(Divider)(({ theme }) => ({
  marginTop: 24,
  marginBottom: 24,
}));
const ChipStatus = styled(ChipAlphaStatus)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

export function UserWalletHistoryMobile() {
  const t = useTranslations('index');
  const [status, setStatus] = React.useState<NetworkTxStatus | 'ALL'>();
  const [history, setHistory] = React.useState('All');
  const handleSubmitFilter = (data: any) => {};
  const handleResetFilter = (data: any) => {};
  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as NetworkTxStatus);
  };
  const handleChangeSelectHistory = (event: SelectChangeEvent) => {
    setHistory(event.target.value as string);
  };
  const formik = useFormik({
    initialValues: {
      sFrom: '' as any,
      sTo: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleSubmitFilter,
    onReset: handleResetFilter,
  });
  return (
    <Fragment>
      <CardWhiteShadow mt={1} sx={{ paddingY: 3 }} borderRadius={0}>
        <Typography variant={'h5' as any} component='span'>
          {t('history')}
        </Typography>
        <Stack spacing={1.5} marginTop={1.5}>
          <Select
            value={history}
            onChange={handleChangeSelectHistory}
            defaultValue='AllHistory'
          >
            <MenuItem value='All'>{t('all_history')}</MenuItem>
            <MenuItem value='Buy'>{t('buy')}</MenuItem>
            <MenuItem value='Profit'>{t('sell')}</MenuItem>
            <MenuItem value='Invest'>{t('invest')}</MenuItem>
            <MenuItem value='Withdraw'>{t('divest')}</MenuItem>
          </Select>

          <Select value={status} onChange={handleChangeSelectStatus}>
            <MenuItem value='ALL'>{t('all_status')}</MenuItem>
            <MenuItem value={NetworkTxStatus.SUCCESS}>{t('success')}</MenuItem>
            <MenuItem value={NetworkTxStatus.PENDING}>{t('pending')}</MenuItem>
            <MenuItem value={NetworkTxStatus.FAIL}>{t('fail')}</MenuItem>
          </Select>
        </Stack>
        <Stack spacing={1} marginTop={1.5}>
          <FormikInputDate
            name='sfrom'
            placeholder={t('from')}
            formik={formik}
          />
          <FormikInputDate name='sTo' placeholder={t('to')} formik={formik} />
        </Stack>
        <Stack flexDirection='column' marginTop={3}>
          {React.Children.toArray(
            ListWalletData.map((item) => (
              <Box>
                <Typography variant={'body2' as any} component='span'>
                  {item.date}
                </Typography>
                <Stack justifyContent='space-between' marginTop={1.5}>
                  <Stack gap={0.4} flexDirection='column'>
                    <Typography variant={'body2Semi' as any} component='span'>
                      {item.name}
                    </Typography>
                    <Typography variant={'body2' as any} component='span'>
                      {item.type}
                    </Typography>
                  </Stack>
                  <Stack gap={1.5} flexDirection='column'>
                    <TitleAmount>{`(USDT) ${item.amount}`}</TitleAmount>
                    <Box>
                      <ChipStatus label={item.status} className={item.status} />
                    </Box>
                  </Stack>
                </Stack>
                <DividerWallet />
              </Box>
            ))
          )}
        </Stack>
      </CardWhiteShadow>
    </Fragment>
  );
}
