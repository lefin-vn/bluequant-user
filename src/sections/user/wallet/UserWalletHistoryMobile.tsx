import { CardWhiteShadow } from '@/components/card/Card';
import {
  ChipAlphaStatus,
  ChipTransactionTableType,
} from '@/components/chip/AppChip';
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
import {
  ITransactionBtn,
  NetworkTxStatus,
  TransactionTableType,
  TransactionType,
} from '@/dto/transaction-dto/transaction.enum';
import { useAppSelector } from '@/redux/store';
import { getTransactionSlice } from '@/redux/slices/transaction-slice';
import { useFetchTransaction } from '@/hooks/fetch/use-fetch-transaction';
import {
  GetTransactionsDto,
  TransactionDto,
} from '@/dto/transaction-dto/transaction-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { HelperUtil } from '@/utils/helper';
import { FormatUtil } from '@/utils/format';
import Constants from '@/utils/constant';
import { AppTooltip } from '@/components/tooltip/AppTooltip';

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
  const { myProfile } = useAppSelector(getUserSlice);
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
  const calculateAmount = (transaction) => {
    return transaction;
  };
  const generateFilterType = (transaction: TransactionDto) => {
    const isReceiver = transaction.receiverId === myProfile?.id;
    switch (transaction.type) {
      case TransactionType.BUY_ALPHA:
        if (!!transaction.alphaId) {
          return isReceiver
            ? TransactionTableType.SELL_ALPHA
            : TransactionTableType.BUY_ALPHA;
        }
      default:
        return transaction.type;
    }
  };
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
              const senderOrReceiver = HelperUtil.getSenderOrReceiver(
                myProfile?.id as any,
                item.senderId as any,
                item.sender as any,
                item.receiver as any
              );
              const amount = calculateAmount(
                item.networkTransaction?.transactionLogs
              );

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
                      >
                        <AppTooltip
                          className='primary'
                          title={senderOrReceiver?.evmAddress}
                          arrow
                        >
                          <span>
                            {FormatUtil.ellipsisAddress(
                              senderOrReceiver?.evmAddress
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
                        {`Fee - ${item.networkTransaction?.gasPrice}`}
                      </Typography>
                    </Stack>
                    <Stack gap={1} flexDirection='column'>
                      <Typography
                        variant={'body2Semi' as any}
                        color={amount < 0 ? '#D2311B' : '#0F8A6F'}
                      >
                        {amount < 0
                          ? `- ${Math.abs(amount)} (USDT)`
                          : `+ ${Math.abs(amount)} (USDT)`}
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
