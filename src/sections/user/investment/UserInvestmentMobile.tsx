import { NavigationLink } from '@/components/NavigationLink';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import { CardWhiteShadow } from '@/components/card/Card';
import { ModalDepositBot } from '@/components/modal/ModalDepositBot';
import { ModalRunBot } from '@/components/modal/ModalRunBot';
import { AppToggle } from '@/components/toggle/AppToggle';
import { BotTransactionStatus } from '@/dto/bot-dto/bot.enum';
import { IExchangeType } from '@/dto/common.dto';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useInvestmentAction } from '@/hooks/user-investment-action';
import { useInvestmentPage } from '@/hooks/user-investment-page';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import { NumUtil } from '@/utils/number';
import {
  Avatar,
  Box,
  MenuItem,
  Select,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { Fragment } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { BinanceBalance } from '../history/BinanceBalance';
import {
  MainUserContentTab,
  UserSubTabContainer,
} from '../styles/user-component-style';
import {
  ChipStatus,
  TitleAmount,
  TitleTotal,
} from '../styles/user-investment-mobile-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { ModalViewDetailInvest } from '@/components/modal/ModalViewDetailInvest';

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

  const {
    onChangeExchangeTab,
    totalPnl,
    handleChangeSelectStatus,
    status,
    totalInvest,
    totalTrade,
    botTransactions,
  } = useInvestmentPage({
    userInfo,
    isMyProfile,
  });

  const {
    visibleModalDepositBot,
    handleCloseModalDepositBot,
    visibleModalRunBot,
    closeModalRunBot,
    visibleModalViewDetail,
    handleCloseModalViewDetail,
    handleUpdateStatus,
    openInvestMore,
    botStatistics,
    openViewDetail,
  } = useInvestmentAction();

  return (
    <Fragment>
      <UserSubTabContainer gap={2}>
        <AppToggle
          width={120}
          onChange={onChangeExchangeTab}
          defaultValue={IExchangeType.BINANCE}
          data={{
            ariaLabel: 'user alpha tab toggle',
            options: [{ value: IExchangeType.BINANCE, label: t('binance') }],
          }}
        />
      </UserSubTabContainer>
      <MainUserContentTab>
        <BinanceBalance pnl={totalPnl} />
        <CardWhiteShadow py={3} mt={2}>
          <Stack flexDirection='column' gap={1}>
            <TitleTotal component='span'>
              {t('current_invest')} (USDT)
            </TitleTotal>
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
            <TitleTotal component='span'>{t('current_used')} (USDT)</TitleTotal>
            <Stack flexDirection='column' gap={1}>
              <Typography
                sx={{ fontWeight: 600, fontSize: '26px', color: 'purple' }}
              >
                {`${FormatUtil.formatCurrency(totalTrade, 0)} `}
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
            botTransactions.data?.map((item) => {
              const profit = Number((item as any)?.tradeInfo?.profit);

              return (
                <CardWhiteShadow borderRadius={0}>
                  <Box>
                    <Stack justifyContent='space-between' alignItems={'center'}>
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
                              {GenerateUtil.generateBotName(item?.bot)}
                            </Typography>
                          </Stack>
                        </NavigationLink>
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
                    <Stack flexDirection='column' gap={0.5} mt={1.5}>
                      <Stack alignItems='center'>
                        <Typography
                          sx={{
                            fontSize: '14px',
                            marginRight: '5px',
                            flex: '0 1 150px',
                          }}
                        >
                          {t('last_run')}:
                        </Typography>
                        <Typography sx={{ fontSize: '15px' }} component='span'>
                          {`${FormatUtil.formatDate(
                            item.lastDateRun,
                            Constants.formatDateTime
                          )}`}
                        </Typography>
                      </Stack>
                      <Stack>
                        <Typography
                          sx={{
                            fontSize: '14px',
                            marginRight: '4px',
                            flex: '0 1 150px',
                          }}
                        >
                          {`${t('investment')} (USDT)`}:
                        </Typography>
                        <TitleAmount
                          sx={{
                            marginRight: '6px',
                            color: '#1976d2',
                            fontSize: '15px !important',
                          }}
                        >{` ${item.totalDeposit}`}</TitleAmount>
                      </Stack>
                      <Stack>
                        <CustomTooltip title='Amount of investment used (USDT)'>
                          <Typography
                            sx={{
                              fontSize: '14px',
                              marginRight: '4px',
                              cursor: 'pointer',
                              flex: '0 1 150px',
                            }}
                          >
                            {`AOIU (USDT)`}:
                          </Typography>
                        </CustomTooltip>

                        <Typography
                          sx={{
                            cursor: 'pointer',
                            fontSize: '15px',
                            color: 'purple',
                            fontWeight: 600,
                          }}
                        >
                          {`${FormatUtil.formatCurrency(item.totalTrade, 0)} `}
                        </Typography>

                        <span
                          style={{
                            color: 'rgb(69,100,132)',
                            fontSize: '15px',
                            marginLeft: '5px',
                          }}
                        >
                          {`(${NumUtil.percentage(item.totalTrade, item.totalDeposit)}%)`}
                        </span>
                      </Stack>
                      <Stack alignItems='center' sx={{ height: '22px' }}>
                        <Typography
                          sx={{
                            fontSize: '14px',
                            marginRight: '5px',
                            flex: '0 1 150px',
                          }}
                        >
                          PNL (USDT):{' '}
                        </Typography>{' '}
                        <TitleAmount>
                          {!isNaN(profit) && (
                            <Typography
                              variant={'body2Semi' as any}
                              sx={{
                                fontSize: '15px',
                              }}
                              color={Number(profit) < 0 ? '#D2311B' : '#0F8A6F'}
                            >
                              {`${profit < 0 ? '' : '+'}${FormatUtil.formatCurrency(profit, 0)}`}
                              {/* {Number(row?.lastSevenDays) < 0
                              ? `-${Math.abs(Number(row?.lastSevenDays)) || 0}%`
                              : `+${Math.abs(Number(row?.lastSevenDays)) || 0}%`} */}
                            </Typography>
                          )}
                        </TitleAmount>
                      </Stack>
                    </Stack>
                    {isMyProfile && (
                      <Stack gap={2.5} mt={1} justifyContent={'center'}>
                        <RenderStatusContent
                          status={item.status}
                          t={t}
                          onUpdateStatus={(value) =>
                            handleUpdateStatus(item?.bot?.id, value)
                          }
                          openInvestMore={() => openInvestMore(item)}
                          openViewDetail={() => openViewDetail(item)}
                        />
                      </Stack>
                    )}
                  </Box>
                </CardWhiteShadow>
              );
            })
          )}
          {/* {!!botTransactions?.meta?.itemCount && (
            <AppPagination
              callbackChangePage={handleChangePage}
              count={botTransactions.meta.pageCount}
              page={botTransactions.meta.page + 1}
            />
          )} */}
        </Stack>
        <ModalDepositBot
          open={visibleModalDepositBot}
          handleClose={handleCloseModalDepositBot}
          bot={botStatistics?.bot as any}
          totalDeposit={botStatistics?.totalDeposit}
          isOnProfile
        />
        <ModalRunBot
          open={visibleModalRunBot}
          handleClose={closeModalRunBot}
          bot={botStatistics?.bot as any}
          totalInvest={botStatistics?.totalDeposit}
        />
        <ModalViewDetailInvest
          open={visibleModalViewDetail}
          handleClose={handleCloseModalViewDetail}
          data={botStatistics?.bot as any}
        />
        {/* <AppModal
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
        </AppModal> */}
      </MainUserContentTab>
    </Fragment>
  );
}
