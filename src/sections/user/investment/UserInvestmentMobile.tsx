import { AppBackdrop } from '@/components/AppBackdrop';
import { CardWhiteShadow } from '@/components/card/Card';
import { AppModal } from '@/components/modal/AppModal';
import { AppPagination } from '@/components/Pagination';
import { AppToggle } from '@/components/toggle/AppToggle';
import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { BotUserStatistics } from '@/dto/bot-dto/bot-dto';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { UserDto } from '@/dto/user-dto/user-dto';
import { IExchangeTYPE } from '@/dto/user-dto/user.enum';
import { useFetchBotTransaction } from '@/hooks/fetch/use-fetch-bot-transaction';
import { useVisible } from '@/hooks/use-visible';
import { useIntlRouter } from '@/navigation';
import { getBotSlice, getBotTransactionStart } from '@/redux/slices/bot-slice';
import { getWalletSlice } from '@/redux/slices/wallet-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { botAuthRequest } from '@/request/bot.request';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment, useState } from 'react';
import { toast } from 'react-toastify';
import { IThemeCustom } from '../../theme/theme';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import {
  BtnModalCancel,
  BtnModalSave,
  CapitalModalInput,
  ChipStatus,
  LabelAmount,
  LabelBalance,
  LabelModalInput,
  LabelMount,
  LabelNameBot,
  TitleAmount,
  TitleTotal,
} from '../styles/user-investment-mobile-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { BinanceBalance } from '../history/BinanceBalance';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { NavigationLink } from '@/components/NavigationLink';

const LabelLastSevenDay = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title2Semi,
  marginTop: 4,
  marginBottom: 4,
})) as typeof Typography;
export function UserInvestmentMobile({
  userInfo,
  isMyProfile,
}: {
  userInfo: UserDto;
  isMyProfile: boolean;
}) {
  const t = useTranslations('index');
  const [status, setStatus] = React.useState('all');
  const [inputValueCapital, setInputValueCapital] = useState('');
  const { botTransactions, paramsGetBotTransaction } =
    useAppSelector(getBotSlice);
  const { handleFilter, handleChangePage } = useFetchBotTransaction({
    ...paramsGetBotTransaction,
    userId: userInfo.id,
  });
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();

  const { usdtBalance } = useAppSelector(getWalletSlice);
  const [bot, setBot] = useState<BotUserStatistics>();

  const {
    open: editCapital,
    handleOpen: handleOpenEditCapital,
    handleClose: handleCloseEditCapital,
  } = useVisible();

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as string);
    const status =
      event.target.value === 'all' ? '' : (event.target.value as any);
    handleFilter({
      ...paramsGetBotTransaction,
      status,
    });
  };
  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };

  const totalInvest = botTransactions.data?.reduce(
    (total, item) => total + Number(item.totalDeposit),
    0
  );

  const handleUpdateStatus = async (botId, value) => {
    try {
      setIsLoading(true);
      await botAuthRequest.updateBotTransaction(botId, {
        status: value,
      });
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'bot'));
      setIsLoading(false);
      dispatch(getBotTransactionStart(paramsGetBotTransaction));
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    }
  };
  const handleDeposit = async () => {
    try {
      setIsLoading(true);
      await botAuthRequest.deposit(bot?.bot?.id, {
        amount: Number(inputValueCapital),
      });
      toast.success(t('deposit_successfully'));
      setIsLoading(false);
      handleCloseEditCapital();
      dispatch(getBotTransactionStart(paramsGetBotTransaction));
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    } finally {
      setInputValueCapital('');
    }
  };

  const handleOpenAjustInvestment = (bot: BotUserStatistics) => {
    handleOpenEditCapital();
    setBot(bot);
  };

  const route = useIntlRouter();
  const onChangeExchangeTab = (valueParam) => {
    const relativePathUrl = isMyProfile
      ? `/my-profile`
      : `${GenerateUtil.genUserUrl(userInfo)}`;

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
          defaultValue={IExchangeTYPE.BINANCE}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [{ value: IExchangeTYPE.BINANCE, label: t('binance') }],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        <AppBackdrop isLoading={isLoading} />

        <BinanceBalance />
        <CardWhiteShadow py={3} mt={2}>
          <Stack flexDirection='column' gap={1}>
            <TitleTotal component='span'>{t('total_invest')} (USDT)</TitleTotal>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 26,
                lineHeight: '38px',
                color: 'rgb(25, 118, 210)',
              }}
            >
              {FormatUtil.convertCurrency(totalInvest, 0)}
            </Typography>
          </Stack>
          <Stack flexDirection='column' mt={1}>
            <TitleTotal component='span'>{t('total_used')} (USDT)</TitleTotal>
            <Stack flexDirection='column' gap={1}>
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
        </CardWhiteShadow>
        <Typography mt={3} variant={'h5' as any}>
          {t('invest')}
        </Typography>
        <Stack marginTop={1.5}>
          <Select
            sx={{
              flex: 1,
            }}
            type='select'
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
        <Stack mt={3} gap={1.5} flexDirection='column'>
          {React.Children.toArray(
            botTransactions.data?.map((item) => (
              <CardWhiteShadow borderRadius={0}>
                <Box>
                  <Stack justifyContent='space-between'>
                    <Stack
                      flexDirection='column'
                      justifyContent='space-between'
                    >
                      <NavigationLink
                        href={`/bot/${item?.bot?.id}`}
                        style={{
                          textDecoration: 'none',
                          color: 'unset',
                        }}
                      >
                        <Stack spacing={2} alignItems={'center'}>
                          <Avatar
                            src={
                              GenerateUtil.url(item?.bot?.avatar) ||
                              Constants.defaultAlphaImage
                            }
                            sx={{
                              width: 25,
                              height: 25,
                            }}
                            alt='robot avatar'
                          />
                          <Typography
                            variant={'body2Semi' as any}
                            component='span'
                          >
                            {item.bot?.name}
                          </Typography>
                        </Stack>
                      </NavigationLink>

                      <Stack alignItems='center'>
                        <Typography
                          sx={{ fontSize: '15px', marginRight: '5px' }}
                        >
                          {t('last_run')}:
                        </Typography>
                        <Typography variant={'body2' as any} component='span'>
                          {`${FormatUtil.formatDate(
                            item.lastDateRun,
                            Constants.formatDateTime
                          )}`}
                        </Typography>
                      </Stack>
                    </Stack>
                    <Stack gap={1} flexDirection='column'>
                      <Stack justifyContent='flex-end'>
                        <ChipStatus
                          label={item.status}
                          className={item.status}
                        />
                      </Stack>
                    </Stack>
                  </Stack>
                  <Stack flexDirection='column'>
                    <Stack>
                      <Typography sx={{ fontSize: '15px', marginRight: '4px' }}>
                        {`${t('investment')} (USDT)`}:
                      </Typography>
                      <TitleAmount
                        sx={{ marginRight: '6px', color: '#1976d2' }}
                      >{` ${item.totalDeposit}`}</TitleAmount>
                    </Stack>
                    <Stack>
                      <CustomTooltip title='Amount of investment used (USDT)'>
                        <Typography
                          sx={{
                            fontSize: '15px',
                            marginRight: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          {`AOIU (USDT)`}:
                        </Typography>
                      </CustomTooltip>

                      <Typography
                        sx={{
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: 'purple',
                          fontWeight: 600,
                        }}
                      >
                        {`${FormatUtil.formatCurrency(18000, 0)} `}
                      </Typography>

                      <span
                        style={{
                          color: 'rgb(69,100,132)',
                          fontSize: '15px',
                          marginLeft: '5px',
                        }}
                      >
                        {`(60%)`}
                      </span>
                    </Stack>
                    <Stack alignItems='center' sx={{ height: '22px' }}>
                      <Typography sx={{ fontSize: '15px', marginRight: '5px' }}>
                        {t('last_7_days')}:
                      </Typography>
                      <LabelLastSevenDay
                        variant={'body2' as any}
                        component='div'
                        color={
                          Number(item.lastSevenDays) < 0 ? '#D2311B' : '#0F8A6F'
                        }
                      >
                        {Number(item.lastSevenDays) < 0
                          ? `-${Math.abs(Number(item.lastSevenDays || 0))}%`
                          : `+${Math.abs(Number(item.lastSevenDays || 0))}%`}
                      </LabelLastSevenDay>
                    </Stack>
                  </Stack>
                  {isMyProfile && (
                    <Stack gap={1.2} mt={1}>
                      <RenderStatusContent
                        status={item.status}
                        t={t}
                        handleUpdateStatus={(value) =>
                          handleUpdateStatus(item?.bot?.id, value)
                        }
                        handleOpenAjustInvestment={() =>
                          handleOpenAjustInvestment(item)
                        }
                      />
                    </Stack>
                  )}
                </Box>
              </CardWhiteShadow>
            ))
          )}
          {!!botTransactions?.meta?.itemCount && (
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botTransactions.meta.pageCount}
              page={botTransactions.meta.page + 1}
            />
          )}
        </Stack>
        <AppModal
          width={380}
          open={editCapital}
          onClose={handleCloseEditCapital}
        >
          <Box>
            <Stack flexDirection='column' gap={3}>
              <Typography variant={'h5' as any} component='p' align='center'>
                {t('deposit_val', { value: '' })}
              </Typography>
              <Stack flexDirection='column' gap={3}>
                <LabelNameBot>{bot?.bot?.name}</LabelNameBot>
                <Stack flexDirection='column' gap={1.5}>
                  <Stack justifyContent='space-between'>
                    <LabelMount>{t('amount')}</LabelMount>
                    <LabelBalance>
                      {t('balance_val', { value: usdtBalance })}
                    </LabelBalance>
                  </Stack>
                  <Stack
                    borderRadius={1.5}
                    border='2px solid rgba(42, 133, 255, 0.25)'
                  >
                    <LabelModalInput>USDT</LabelModalInput>
                    <CapitalModalInput
                      value={inputValueCapital}
                      onChange={handleChangeCapital}
                      type='number'
                    ></CapitalModalInput>
                  </Stack>
                </Stack>
              </Stack>
              <Stack gap={2} justifyContent='center'>
                <BtnModalCancel onClick={handleCloseEditCapital}>
                  {t('cancel')}
                </BtnModalCancel>
                <BtnModalSave
                  variant='contained'
                  disabled={!inputValueCapital}
                  onClick={handleDeposit}
                >
                  {t('save')}
                </BtnModalSave>
              </Stack>
            </Stack>
          </Box>
        </AppModal>
      </MainUserContentTab>
    </Fragment>
  );
}
