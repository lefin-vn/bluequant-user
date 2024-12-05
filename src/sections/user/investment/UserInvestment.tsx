import { CardWhiteShadow } from '@/components/card/Card';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { IExchangeType } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useInvestmentPage } from '@/hooks/user-investment-page';
import { FormatUtil } from '@/utils/format';
import { NumUtil } from '@/utils/number';
import {
  Box,
  MenuItem,
  Select,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { BinanceBalance } from '../history/BinanceBalance';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import { UserInvestmentTable } from './UserInvestmentTable';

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
  const t = useTranslations('index');

  const {
    onChangeExchangeTab,
    exchangeTab,
    handleChangeSelectStatus,
    status,
    totalInvest,
    totalPnl,
    botTransactions,
    totalTrade,
  } = useInvestmentPage({
    userInfo,
    isMyProfile,
  });

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={120}
          onChange={onChangeExchangeTab}
          defaultValue={exchangeTab}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [{ value: IExchangeType.BINANCE, label: t('binance') }],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        <BinanceBalance pnl={totalPnl} />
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
                  {t('current_invest')} (USDT)
                </TitleTotal>
                <Stack flexDirection='column' gap={0.5}>
                  <LabelAmount>
                    {FormatUtil.formatCurrency(totalInvest, 0)}
                  </LabelAmount>
                </Stack>
              </Stack>
              <Box margin='0 7px'>|</Box>
              <Stack flexDirection='column' gap={0.5}>
                <TitleTotal component='span'>
                  {t('current_used')} (USDT)
                </TitleTotal>
                <Stack flexDirection='column' gap={0.5}>
                  <Typography
                    sx={{ fontWeight: 600, fontSize: '26px', color: 'purple' }}
                  >
                    {FormatUtil.formatCurrency(totalTrade, 0)}{' '}
                    <span
                      style={{
                        color: 'rgb(69,100,132)',
                        fontSize: '17px',
                      }}
                    >
                      {`(${NumUtil.percentage(totalTrade, totalInvest)}%)`}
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
          {/* {!!botTransactions?.meta?.itemCount && (
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botTransactions.meta.pageCount}
              page={botTransactions.meta.page + 1}
            />
          )} */}
        </InvestmentCardWhiteShadow>
      </MainUserContentTab>
    </Fragment>
  );
}
