import {
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { AppModal } from '@/components/modal/AppModal';
import { ListInvestData } from '@/data/my-page-wallet-data';
import { useVisible } from '@/hooks/use-visible';
import {
  BtnModalCancel,
  BtnModalSave,
  CapitalModalInput,
  ChipStatus,
  LabelBalance,
  LabelModalInput,
  LabelMount,
  LabelNameBot,
  TitleAmount,
  TitleTableCell,
} from '../styles/user-investment-table-style';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { EmptyData } from '@/components/EmptyData';
import { BotUserStatistics } from '@/dto/bot-dto/bot-dto';

export function UserInvestmentTable({ data }: { data: BotUserStatistics[] }) {
  const [inputValueCapital, setInputValueCapital] = useState('');

  const {
    open: editCapital,
    handleOpen: handleOpenEditCapital,
    handleClose: handleCloseEditCapital,
  } = useVisible();
  const t = useTranslations('index');

  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };

  console.log('datadata', data);

  return (
    <Box marginTop={3}>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {data && data?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('bot_alpha_name')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('investment')} (USDT)
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('last_run')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '40%' }}>
                    {t('last_7_days')}
                  </TitleTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {React.Children.toArray(
                  data.map((row, index) => (
                    <TableRow>
                      <TableCell>{row.bot?.name}</TableCell>
                      <TableCell align='right'>{row.totalDeposit}</TableCell>
                      <TableCell>{String(row.lastDateRun)}</TableCell>
                      <TableCell>
                        <ChipStatus label={row.status} className={row.status} />
                      </TableCell>
                      <TitleAmount>
                        <Stack gap={2}>
                          <Box width='35%'>
                            <Typography
                              variant={'body2Semi' as any}
                              color={
                                Number(row?.lastSevenDays) < 0
                                  ? '#D2311B'
                                  : '#0F8A6F'
                              }
                            >
                              {Number(row?.lastSevenDays) < 0
                                ? `-${Math.abs(Number(row?.lastSevenDays))}%`
                                : `+${Math.abs(Number(row?.lastSevenDays))}%`}
                            </Typography>
                          </Box>
                          <Stack gap='10px' width='65%'>
                            <RenderStatusContent
                              status={row.status}
                              handleOpenEditCapital={handleOpenEditCapital}
                              t={t}
                            />
                          </Stack>
                        </Stack>
                      </TitleAmount>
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
      <AppModal open={editCapital} onClose={handleCloseEditCapital}>
        <Box px={2}>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='p' align='center'>
              {t('edit_capital')}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>Bot Name</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('amount')}</LabelMount>
                  <LabelBalance> Balance: 1,000 USDT</LabelBalance>
                </Stack>
                <Stack
                  borderRadius={1.5}
                  border='2px solid rgba(42, 133, 255, 0.25)'
                >
                  <LabelModalInput>USDT</LabelModalInput>
                  <CapitalModalInput
                    value={inputValueCapital}
                    onChange={handleChangeCapital}
                  ></CapitalModalInput>
                </Stack>
              </Stack>
            </Stack>
            <Stack gap={2} justifyContent='center'>
              <BtnModalCancel
                variant='outlined'
                onClick={handleCloseEditCapital}
              >
                {t('cancel')}
              </BtnModalCancel>
              <BtnModalSave
                className='custom'
                variant='contained'
                disabled={!inputValueCapital}
              >
                {t('save')}
              </BtnModalSave>
            </Stack>
          </Stack>
        </Box>
      </AppModal>
    </Box>
  );
}
