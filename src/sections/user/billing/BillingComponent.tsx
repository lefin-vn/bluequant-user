import { EmptyData } from '@/components/EmptyData';
import { AppPagination } from '@/components/Pagination';
import { CardWhiteShadow } from '@/components/card/Card';
import { UserFeeStatusChip } from '@/components/chip/AppChip';
import { ModalPaymentFee } from '@/components/modal/ModalPaymentFee';
import { UserFeeDto } from '@/dto/user-fee/user-fee-dto';
import { UserFeeStatus } from '@/dto/user-fee/user-fee.enum';
import { useFetchUserFee } from '@/hooks/fetch/use-fetch-user-fee';
import { useVisible } from '@/hooks/use-visible';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { FormatUtil } from '@/utils/format';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import {
  Button,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { IThemeCustom } from '../../theme/theme';
import { MainUserContentTab } from '../styles/user-component-style';

const TitleTableCell = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
}));

const ChipStatus = styled(UserFeeStatusChip)(({ theme }) => ({
  borderRadius: '6px ',
  padding: '1px 12px',
}));

export function BillingComponent() {
  const { myProfile } = useAppSelector(getUserSlice);

  const { userFeeList, isLoading, handleChangePage } = useFetchUserFee({
    userId: myProfile?.id,
    orderBy: 'startDate',
  });
  const t = useTranslations('index');

  const [selectedBilling, setSelectedBilling] = useState<any | null>(null);

  const {
    open: visibleModalPayment,
    handleOpen: openModalPayment,
    handleClose: closeModalPayment,
  } = useVisible();

  return (
    <MainUserContentTab>
      <CardWhiteShadow>
        <TableContainer className='app-table' component={Paper}>
          <Table sx={{ minWidth: 900 }} aria-label='simple table'>
            {userFeeList?.data && userFeeList.data?.length > 0 ? (
              <>
                <TableHead>
                  <TableRow>
                    <TitleTableCell sx={{ width: '25%' }}>
                      {t('duration')}
                    </TitleTableCell>
                    <TitleTableCell sx={{ textAlign: 'left', width: '16.66%' }}>
                      {t('profit')}
                    </TitleTableCell>
                    <TitleTableCell sx={{ textAlign: 'left', width: '16.66%' }}>
                      {t('fee')}
                    </TitleTableCell>
                    <TitleTableCell
                      sx={{ textAlign: 'center', width: '16.66%' }}
                    >
                      {t('status')}
                    </TitleTableCell>
                    <TitleTableCell sx={{ textAlign: 'center', width: '10%' }}>
                      {t('actions')}
                    </TitleTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {React.Children.toArray(
                    userFeeList?.data?.map((row: UserFeeDto, index) => {
                      return (
                        <TableRow
                          sx={{
                            borderBottom: '1px solid rgba(224, 224, 224, 0.5)',
                          }}
                        >
                          <TableCell
                            sx={{
                              textAlign: 'left',
                              display: 'flex',
                              justifyContent: 'flex-start',
                              paddingBottom: '12px !important',
                            }}
                          >
                            <Stack flexDirection='column' alignItems='center'>
                              {FormatUtil.formatDate(
                                row?.startDate as string,
                                Constants.formatDateTimeSortYear,
                                '......'
                              )}
                              <ArrowDownwardIcon fontSize='small' />
                              {FormatUtil.formatDate(
                                row.endDate as string,
                                Constants.formatDateTimeSortYear,
                                '......'
                              )}
                            </Stack>
                          </TableCell>
                          <TableCell
                            sx={{
                              paddingBottom: '12px',
                            }}
                          >
                            <Typography
                              variant={'body2Semi' as any}
                              sx={{
                                minWidth: '100px',
                                color:
                                  Number(row.profit) >= 0
                                    ? 'rgb(15, 138, 111)'
                                    : '#ff0303d4 ',
                                fontWeight: 'bold ',
                              }}
                            >
                              {`${FormatUtil.formatCurrency(row.profit, 0, 2)} `}{' '}
                              USDT
                            </Typography>
                          </TableCell>

                          <TableCell>
                            {Number(row.fee) > 0 && Number(row.profit) > 0 ? (
                              <Typography
                                variant={'body2Semi' as any}
                                sx={{
                                  minWidth: '100px',
                                  color: '#ff0303d4 ',
                                  fontWeight: 'bold ',
                                }}
                              >
                                {`${FormatUtil.formatCurrency(row.fee, 0, 2)} `}{' '}
                                USDT
                              </Typography>
                            ) : (
                              <Chip
                                label='NO FEE'
                                sx={{
                                  background: '#1976d2',
                                  color: 'white',
                                  fontWeight: 600,
                                  padding: '1px 12px',
                                  height: 'unset',
                                  borderRadius: '6px',
                                }}
                              />
                            )}
                          </TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>
                            <ChipStatus
                              label={row?.status}
                              className={row?.status}
                            />
                          </TableCell>
                          <TableCell sx={{ textAlign: 'center' }}>
                            <Button
                              variant='contained'
                              className='custom'
                              sx={{
                                height: '36px',
                              }}
                              onClick={(e) => {
                                setSelectedBilling(row);
                                openModalPayment();
                              }}
                              disabled={row?.status !== UserFeeStatus.PENDING}
                            >
                              {t('payment_val', { value: '' })}
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </>
            ) : (
              <EmptyData />
            )}
            <ModalPaymentFee
              handleClose={closeModalPayment}
              open={visibleModalPayment}
              billing={selectedBilling}
            />
          </Table>
        </TableContainer>
        {!!userFeeList?.meta?.itemCount && (
          <AppPagination
            callbackChangePage={handleChangePage}
            count={userFeeList?.meta?.pageCount}
            page={userFeeList?.meta?.page + 1}
          />
        )}
      </CardWhiteShadow>
    </MainUserContentTab>
  );
}
