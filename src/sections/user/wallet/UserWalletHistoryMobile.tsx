import { CardWhiteShadow } from '@/components/card/Card';
import {
  ChipAlphaStatus,
  ChipTransactionTableType,
} from '@/components/chip/AppChip';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import {
  ITransactionBtn,
  NetworkTxStatus,
} from '@/dto/transaction-dto/transaction.enum';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import { useWalletTransaction } from '@/hooks/use-wallet-transaction';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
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
  const [status, setStatus] = React.useState(NetworkTxStatus.ALL);
  const [history, setHistory] = React.useState(ITransactionBtn.ALL);
  const {
    valueAmount,
    colorAmount,
    valueFee,
    getToAddress,
    generateFilterType,
    senderOrReceiver,
  } = useWalletTransaction();
  const { transactions, paramsGetTransactions } =
    useAppSelector(getTransactionSlice);

  const { handleFilter, handleResetFilter } = useFetchTransaction(
    paramsGetTransactions
  );

  const handleSubmitFilter = (data: any) => {};
  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as NetworkTxStatus);
    handleFilter({
      ...paramsGetTransactions,
      status:
        event.target.value === NetworkTxStatus.ALL
          ? ''
          : (event.target.value as NetworkTxStatus),
    });
  };
  const handleChangeSelectHistory = (event: SelectChangeEvent) => {
    const history = event.target.value;
    setHistory(event.target.value as ITransactionBtn);
    handleFilter({
      ...paramsGetTransactions,
      filterType: history === ITransactionBtn.ALL ? '' : history,
    });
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
            <MenuItem value={ITransactionBtn.ALL}>{t('all_history')}</MenuItem>
            <MenuItem value={ITransactionBtn.BUY}>{t('buy')}</MenuItem>
            <MenuItem value={ITransactionBtn.SELL}>{t('sell')}</MenuItem>
            <MenuItem value={ITransactionBtn.APPROVE}>{t('approve')}</MenuItem>
            <MenuItem value={ITransactionBtn.INVEST}>{t('invest')}</MenuItem>
            <MenuItem value={ITransactionBtn.DIVEST}>{t('divest')}</MenuItem>
          </Select>

          <Select value={status} onChange={handleChangeSelectStatus}>
            <MenuItem value={NetworkTxStatus.ALL}>{t('all_status')}</MenuItem>
            <MenuItem value={NetworkTxStatus.SUCCESS}>{t('success')}</MenuItem>
            <MenuItem value={NetworkTxStatus.PENDING}>{t('pending')}</MenuItem>
            <MenuItem value={NetworkTxStatus.FAIL}>{t('fail')}</MenuItem>
          </Select>
        </Stack>
        {/* <Stack spacing={1} marginTop={1.5}>
          <FormikInputDate
            name='sfrom'
            placeholder={t('from')}
            formik={formik}
          />
          <FormikInputDate name='sTo' placeholder={t('to')} formik={formik} />
        </Stack> */}
        <Stack flexDirection='column' marginTop={3}>
          {React.Children.toArray(
            transactions.data?.map((item) => {
              const filterType = generateFilterType(item);

              return (
                <Box>
                  <Typography variant={'body2' as any} component='span'>
                    {`No ${item.id} - ${FormatUtil.formatDate(
                      item.createdAt,
                      Constants.formatOnlyFullDate
                    )}`}
                  </Typography>
                  <Stack justifyContent='space-between' marginTop={1.5}>
                    <Stack gap={1} flexDirection='column'>
                      <Typography
                        variant={'body2Semi' as any}
                        component='span'
                        color='text.primary'
                        onClick={() =>
                          window.open(
                            `${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${getToAddress(item)}`,
                            '_blank',
                            'noopener,noreferrer'
                          )
                        }
                      >
                        <AppTooltip
                          className='primary'
                          title={senderOrReceiver(item)?.evmAddress}
                          arrow
                        >
                          <span>
                            {FormatUtil.ellipsisAddress(
                              senderOrReceiver(item)?.evmAddress as any
                            )}
                          </span>
                        </AppTooltip>
                      </Typography>
                      <Typography variant={'body2' as any} component='span'>
                        <ChipTransactionTableType
                          label={t(`enum_${filterType}` as any)}
                          className={filterType}
                        />
                      </Typography>

                      <Typography variant={'body2' as any} component='span'>
                        {`Fee - ${valueFee(item.networkTransaction)}`}
                      </Typography>
                    </Stack>
                    <Stack gap={1} flexDirection='column'>
                      <Typography
                        variant={'body2Semi' as any}
                        color={colorAmount(item)}
                      >
                        {valueAmount(item)}
                      </Typography>
                      <Box>
                        <ChipStatus
                          label={item.networkTransaction?.status}
                          className={item.networkTransaction?.status}
                        />
                      </Box>
                    </Stack>
                  </Stack>
                  <DividerWallet />
                </Box>
              );
            })
          )}
        </Stack>
      </CardWhiteShadow>
    </Fragment>
  );
}
