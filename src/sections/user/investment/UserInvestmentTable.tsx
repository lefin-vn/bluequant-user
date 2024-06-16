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
import { useVisible } from '@/hooks/UseVisible';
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

export function UserInvestmentTable() {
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

  return (
    <Box marginTop={3}>
      <TableContainer className='app-table' component={Paper}>
        <Table sx={{ minWidth: 900 }} aria-label='simple table'>
          {ListInvestData && ListInvestData?.length > 0 ? (
            <>
              <TableHead>
                <TableRow>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('th_bot_alpha_name')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('th_investment')} (USDT)
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '15%' }}>
                    {t('th_last_run')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '10%' }}>
                    {t('th_status')}
                  </TitleTableCell>
                  <TitleTableCell sx={{ width: '40%' }}>
                    {t('th_last_seven_days')}
                  </TitleTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {React.Children.toArray(
                  ListInvestData.map((row, index) => (
                    <TableRow>
                      <TableCell>{row.name}</TableCell>
                      <TableCell align='right'>{row.investment}</TableCell>
                      <TableCell>{row.lastRun}</TableCell>
                      <TableCell>
                        <ChipStatus label={row.status} className={row.status} />
                      </TableCell>
                      <TitleAmount>
                        <Stack gap={2}>
                          <Box width='35%'>
                            <Typography
                              variant={'body2Semi' as any}
                              color={
                                row.lastSevenDays < 0 ? '#D2311B' : '#0F8A6F'
                              }
                            >
                              {row.lastSevenDays < 0
                                ? `-${Math.abs(row.lastSevenDays)}%`
                                : `+${Math.abs(row.lastSevenDays)}%`}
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
              {t('title_capital_modal')}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>Bot Name</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('label_amount')}</LabelMount>
                  <LabelBalance> {t('label_balance')}: 1,000 USDT</LabelBalance>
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
                {t('label_cancel')}
              </BtnModalCancel>
              <BtnModalSave
                className='custom'
                variant='contained'
                disabled={!inputValueCapital}
              >
                {t('label_save')}
              </BtnModalSave>
            </Stack>
          </Stack>
        </Box>
      </AppModal>
    </Box>
  );
}
