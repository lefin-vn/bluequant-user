import { CardWhiteShadow } from '@/components/card/Card';
import {
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { IThemeCustom } from '../../theme/theme';
import { UserInvestmentTable } from './UserInvestmentTable';
import { MainUserContentTab } from '../styles/user-component-style';
import { useFetchBotTransaction } from '@/hooks/fetch/use-fetch-bot-transaction';
import { useAppSelector } from '@/redux/store';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { FormatUtil } from '@/utils/format';
import { AppPagination } from '@/components/Pagination';

const TitleTotal = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;
const LabelAmount = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: 32,
  lineHeight: '38px',
  color: 'rgb(25, 118, 210)',
}));
const InvestmentCardWhiteShadow = styled(CardWhiteShadow)(() => ({
  padding: 24,
  borderRadius: 8,
})) as typeof CardWhiteShadow;

export function UserInvestment() {
  const [status, setStatus] = React.useState<BotTransactionStatus | 'all'>(
    'all'
  );

  const t = useTranslations('index');
  const { botTransactions, paramsGetBotTransaction } =
    useAppSelector(getBotSlice);
  const { handleFilter, handleChangePage } = useFetchBotTransaction(
    paramsGetBotTransaction
  );

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as any);
    const status =
      event.target.value === 'all' ? '' : (event.target.value as any);
    handleFilter({
      ...paramsGetBotTransaction,
      status,
    });
  };

  const totalInvest = botTransactions.data?.reduce(
    (total, item) => total + Number(item.totalDeposit) || 0,
    0
  );
  return (
    <MainUserContentTab>
      <InvestmentCardWhiteShadow>
        <Stack justifyContent='space-between' alignItems='center'>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='span'>
              {t('invest')}
            </Typography>
            <Select
              sx={{
                width: 222,
              }}
              value={status}
              onChange={handleChangeSelectStatus}
              defaultValue='all'
            >
              <MenuItem value='all'>{t('all_status')}</MenuItem>
              <MenuItem value={BotTransactionStatus.RUNNING}>
                {t('running')}
              </MenuItem>
              <MenuItem value={BotTransactionStatus.STOPPED}>
                {t('stoped')}
              </MenuItem>
            </Select>
          </Stack>
          <Stack flexDirection='column' gap={0.5}>
            <TitleTotal component='span'>{t('total_investment')}</TitleTotal>
            <LabelAmount>
              {`${FormatUtil.formatCurrency(totalInvest)} `}
              <span style={{ color: 'rgb(69,100,132)' }}>USDT</span>
            </LabelAmount>
          </Stack>
        </Stack>
        <UserInvestmentTable data={botTransactions.data} />
        {!!botTransactions?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={botTransactions.meta.pageCount}
            page={botTransactions.meta.page + 1}
          />
        )}
      </InvestmentCardWhiteShadow>
    </MainUserContentTab>
  );
}
