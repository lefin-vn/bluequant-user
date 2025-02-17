import { EmptyData } from '@/components/EmptyData';
import { NavigationLink } from '@/components/NavigationLink';
import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import { OrderSideChip, OrderStatusChip } from '@/components/chip/AppChip';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { StickyTableCell } from '@/components/table/StickyTableCell';
import { useFetchBotOrderTrade } from '@/hooks/fetch/use-fetch-bot-order-trade';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import { GenerateUtil } from '@/utils/generate';
import {
  Avatar,
  Box,
  Button,
  InputBase,
  LinearProgress,
  Paper,
  SelectChangeEvent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Theme,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import React from 'react';
import { TitleTableCell } from '../styles/user-investment-table-style';
import { BotHistorySelectStatus } from './BotHistorySelectStatus';
import { BotHistorySelectType } from './BotHistorySelectType';
import { IBotHistoryField } from '@/dto/user-dto/user.enum';
import clsx from 'clsx';
import { TableHeadTopAuthor } from '@/components/table/TopAuthorTable';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ClearBtn } from '@/components/form/FormSearchAlpha';
import { FilterSvg } from '@/components/svgs/Filter';
import { UserDto } from '@/dto/user-dto/user-dto';

export function BotHistoryOrderTrade({ userInfo }: { userInfo?: UserDto }) {
  const { histories, isLoading, handleChangePage, handleFilter, paramsState } =
    useFetchBotOrderTrade({
      userId: userInfo?.id,
    });
  const handleSearch = async (data) => {
    try {
      handleFilter({
        ...paramsState,
        botName: data.botName ? data.botName : undefined,
        tokenCode: data.tokenCode ? data.tokenCode : undefined,
        status: data.status == 'ALL' ? undefined : data.status,
        side: data.side == 'ALL' ? undefined : data.side,
      });
    } catch (error: any) {}
  };
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const theme = useTheme();
  const formik = useFormik({
    initialValues: {
      botName: '',
      tokenCode: '',
      status: 'ALL',
      side: 'ALL',
    },
    onSubmit: handleSearch,
  });
  const handleChangeStatus = (event: SelectChangeEvent) => {
    formik.setFieldValue('status', event.target.value);
  };
  const handleChangeType = (event: SelectChangeEvent) => {
    formik.setFieldValue('side', event.target.value);
  };
  const renderClassSortAble = (field) =>
    clsx(orderBy === field && 'active', 'sortAble hv');
  const orderBy = paramsState.orderBy;

  const changeOrder = (order: IBotHistoryField) => () => {
    const newOrderBy = orderBy !== order ? order : '';
    handleFilter({
      ...paramsState,
      orderBy: newOrderBy,
    });
  };

  return (
    <Box marginTop={3}>
      <CardWhiteShadow mt={1} sx={{ paddingY: 3 }}>
        <Stack gap={3} flexDirection='column'>
          <Typography variant={'h5' as any} component='span'>
            {t('history')}
          </Typography>
          <Stack gap={1.5} flexDirection={isSmDown ? 'column' : 'row'}>
            <Stack gap={1.5}>
              <Box>
                <FormikInputField
                  name='botName'
                  placeholder={'Enter Bot Name'}
                  formik={formik}
                  inputField={InputBase}
                  sx={{
                    input: {
                      borderRadius: '4px !important',
                      height: '37px',
                    },
                  }}
                />
              </Box>
              <Box>
                <FormikInputField
                  name='tokenCode'
                  placeholder={'Enter Token'}
                  formik={formik}
                  inputField={InputBase}
                  sx={{
                    input: {
                      borderRadius: '4px !important',
                      height: '37px',
                    },
                  }}
                />
              </Box>
            </Stack>
            <Stack gap={1.5}>
              <BotHistorySelectType
                value={formik.values.side}
                onChange={handleChangeType}
              />
              <BotHistorySelectStatus
                sx={{ width: 200 }}
                value={formik.values.status}
                onChange={handleChangeStatus}
              />
            </Stack>
            <Stack>
              <ClearBtn
                onClick={() => {
                  formik.resetForm();
                  formik.setFieldValue('status', 'ALL');
                  formik.setFieldValue('side', 'ALL');
                }}
                className={
                  !(formik.isValid && formik.dirty) ? 'disabled-pointer ' : ''
                }
                variant='outlined'
              >
                <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
                {t('clear')}
              </ClearBtn>
              <Button
                variant='contained'
                className='custom'
                sx={{ width: '110px', marginLeft: '10px' }}
                onClick={() => {
                  formik.handleSubmit();
                }}
              >
                {t('search')}
              </Button>
            </Stack>
          </Stack>
          {isLoading && <LinearProgress sx={{ marginBottom: 1 }} />}
          <TableContainer className='app-table' component={Paper}>
            <Table sx={{ minWidth: 900 }} aria-label='simple table'>
              {histories.data && histories?.data.length > 0 ? (
                <>
                  <TableHeadTopAuthor>
                    <TableRow>
                      <StickyTableCell
                        className={renderClassSortAble(
                          IBotHistoryField.orderId
                        )}
                        onClick={changeOrder(IBotHistoryField.orderId)}
                      >
                        Order ID
                      </StickyTableCell>
                      <StickyTableCell
                        left={91.5}
                        className={renderClassSortAble(
                          IBotHistoryField.botName
                        )}
                        onClick={changeOrder(IBotHistoryField.botName)}
                      >
                        {t('bot_name')}
                      </StickyTableCell>
                      <TitleTableCell
                        align='right'
                        className={renderClassSortAble(
                          IBotHistoryField.origQty
                        )}
                        onClick={changeOrder(IBotHistoryField.origQty)}
                      >
                        Quantity
                      </TitleTableCell>
                      <TitleTableCell
                        align='center'
                        className={renderClassSortAble(IBotHistoryField.date)}
                        onClick={changeOrder(IBotHistoryField.date)}
                      >
                        {t('date')}
                      </TitleTableCell>
                      <TitleTableCell>Token</TitleTableCell>
                      <TitleTableCell>{t('type')}</TitleTableCell>
                      <TitleTableCell>{t('exchange')}</TitleTableCell>
                      <TitleTableCell>{t('status')}</TitleTableCell>
                    </TableRow>
                  </TableHeadTopAuthor>
                  <TableBody>
                    {React.Children.toArray(
                      histories.data.map((row, index) => (
                        <TableRow>
                          <StickyTableCell>
                            <Typography variant={'body2Semi' as any}>
                              {row?.orderId}
                            </Typography>
                          </StickyTableCell>
                          <StickyTableCell left={91.5}>
                            <NavigationLink
                              href={`/bot/${row?.bot?.id}`}
                              style={{
                                textDecoration: 'none',
                                color: 'unset',
                              }}
                            >
                              <Stack spacing={2} alignItems={'center'}>
                                <Avatar
                                  src={
                                    GenerateUtil.url(
                                      row?.botStatistic?.bot?.avatar
                                    ) || Constants.defaultAlphaImage
                                  }
                                  sx={{
                                    width: 38,
                                    height: 38,
                                  }}
                                  alt='robot avatar'
                                />
                                <b>{row?.bot?.name}</b>
                              </Stack>
                            </NavigationLink>
                          </StickyTableCell>
                          <TableCell
                            align='right'
                            sx={{
                              color: '#1976d2 !important',
                              fontWeight: 'bold !important',
                            }}
                          >
                            {`${FormatUtil.formatCurrency(row?.origQty) || 0}`}
                          </TableCell>
                          <TableCell width={140} align='center'>
                            {FormatUtil.formatDate(
                              row?.createdAt,
                              Constants.formatDateTime
                            )}
                          </TableCell>
                          <TableCell>
                            <Stack spacing={2} alignItems={'center'}>
                              <Avatar
                                src={
                                  GenerateUtil.url(row?.token?.imageUrl) ||
                                  Constants.defaultAlphaImage
                                }
                                sx={{
                                  width: 28,
                                  height: 28,
                                }}
                                alt='token avatar'
                              />
                              <b>{row?.token?.code}</b>
                            </Stack>
                          </TableCell>

                          <TableCell>
                            <OrderSideChip
                              label={row?.side}
                              className={row?.side}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography
                              variant={'body2Semi' as any}
                              color={theme.palette.secondary.main}
                            >
                              {row?.exchange}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <OrderStatusChip
                              label={row.status}
                              className={row.status}
                            />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </>
              ) : (
                <EmptyData />
              )}
            </Table>
          </TableContainer>
        </Stack>
        {!!histories?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={histories.meta.pageCount}
            page={histories.meta.page + 1}
          />
        )}
      </CardWhiteShadow>
    </Box>
  );
}
