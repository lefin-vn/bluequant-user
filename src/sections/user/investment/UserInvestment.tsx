import { CardWhiteShadow } from '@/components/card/Card';
import { AppPagination } from '@/components/Pagination';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useFetchBotTransaction } from '@/hooks/fetch/use-fetch-bot-transaction';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { FormatUtil } from '@/utils/format';
import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserInvestmentTable } from './UserInvestmentTable';
import { AppToggle } from '@/components/toggle/AppToggle';
import { useIntlRouter } from '@/navigation';
import { useSearchParams } from 'next/navigation';
import { IExchangeTYPE } from '@/dto/user-dto/user.enum';
import { BinanceBalance } from '../history/BinanceBalance';
import { GenerateUtil } from '@/utils/generate';

const TitleTotal = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;
const LabelAmount = styled(Typography)(() => ({
  fontWeight: 700,
  fontSize: 28,
  lineHeight: '38px',
  color: 'rgb(25, 118, 210)',
}));
const InvestmentCardWhiteShadow = styled(CardWhiteShadow)(() => ({
  padding: 24,
  borderRadius: 8,
})) as typeof CardWhiteShadow;

export function UserInvestment({
  userInfo,
  isMyProfile = false,
}: {
  userInfo: UserDto;
  isMyProfile?: boolean;
}) {
  const [status, setStatus] = React.useState<BotTransactionStatus | 'all'>(
    'all'
  );

  const route = useIntlRouter();
  const searchParams = useSearchParams();

  const exchangeTabParams = searchParams?.get('exchangeTab');
  const exchangeTab = exchangeTabParams || IExchangeTYPE.BINANCE;

  const t = useTranslations('index');
  const { botTransactions, paramsGetBotTransaction } =
    useAppSelector(getBotSlice);
  const { handleFilter, handleChangePage } = useFetchBotTransaction({
    ...paramsGetBotTransaction,
    userId: userInfo.id,
  });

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

  const relativePathUrl = isMyProfile
    ? `/my-profile`
    : `${GenerateUtil.genUserUrl(userInfo)}`;

  const onChangeExchangeTab = (valueParam) => {
    route.push(
      `${relativePathUrl}?tab=INVESTMENT&exchangeTab=${valueParam}`,
      {}
    );
  };
  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={120}
          onChange={onChangeExchangeTab}
          defaultValue={exchangeTab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [{ value: IExchangeTYPE.BINANCE, label: t('binance') }],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        <BinanceBalance />
        <InvestmentCardWhiteShadow sx={{ marginTop: 1 }}>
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
            <Stack>
              <Stack flexDirection='column' gap={0.5}>
                <TitleTotal component='span'>
                  {t('total_investment')} (USDT)
                </TitleTotal>
                <Stack flexDirection='column' gap={0.5}>
                  <LabelAmount>
                    {`${FormatUtil.formatCurrency(totalInvest, 0)} `}
                  </LabelAmount>
                </Stack>
              </Stack>
              <Box margin='0 7px'>|</Box>
              <Stack flexDirection='column' gap={0.5}>
                <TitleTotal component='span'>
                  {t('total_used')} (USDT)
                </TitleTotal>
                <Stack flexDirection='column' gap={0.5}>
                  <Typography
                    sx={{ fontWeight: 600, fontSize: '26px', color: 'purple' }}
                  >
                    {`${FormatUtil.formatCurrency(28000, 0)} `}
                    <span
                      style={{
                        color: 'rgb(69,100,132)',
                        fontSize: '17px',
                      }}
                    >
                      {`(60%)`}
                    </span>
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </Stack>
          <UserInvestmentTable
            data={botTransactions.data}
            isMyProfile={isMyProfile}
          />
          {!!botTransactions?.meta?.itemCount && (
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botTransactions.meta.pageCount}
              page={botTransactions.meta.page + 1}
            />
          )}
        </InvestmentCardWhiteShadow>
      </MainUserContentTab>
    </Fragment>
  );
}
