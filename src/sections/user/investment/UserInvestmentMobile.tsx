import { useState } from 'react';
import { CardWhiteShadow } from '@/components/card/Card';
import {
  Stack,
  Typography,
  styled,
  Select,
  MenuItem,
  SelectChangeEvent,
  Box,
  inputBaseClasses,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { IThemeCustom } from '../../theme/theme';
import { useVisible } from '@/hooks/use-visible';
import { AppModal } from '@/components/modal/AppModal';
import { RenderStatusContent } from './UserInvestmentStatusContent';
import { ListInvestData } from '@/data/my-page-wallet-data';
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

const LabelLastSevenDay = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title2Semi,
  marginTop: 12,
  marginBottom: 24,
})) as typeof Typography;
export function UserInvestmentMobile() {
  const t = useTranslations('index');
  const [status, setStatus] = React.useState('All');
  const [inputValueCapital, setInputValueCapital] = useState('');
  const {
    open: editCapital,
    handleOpen: handleOpenEditCapital,
    handleClose: handleCloseEditCapital,
  } = useVisible();

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as string);
  };
  const handleChangeCapital = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValueCapital(event.target.value);
  };
  return (
    <Box>
      <CardWhiteShadow py={3}>
        <Stack flexDirection='column' gap={3}>
          <TitleTotal component='span'>{t('total_invest')}</TitleTotal>
          <LabelAmount>10,000 USDT</LabelAmount>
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
          defaultValue='All'
        >
          <MenuItem value='All'>{t('all_status')}</MenuItem>
          <MenuItem value='Running'>{t('running')}</MenuItem>
          <MenuItem value='Stoped'>{t('stoped')}</MenuItem>
        </Select>
      </Stack>
      <Stack mt={3} gap={1.5} flexDirection='column'>
        {React.Children.toArray(
          ListInvestData.map((item) => (
            <CardWhiteShadow borderRadius={0}>
              <Box>
                <Stack justifyContent='space-between'>
                  <Stack gap={0.4} flexDirection='column'>
                    <Typography variant={'body2Semi' as any} component='span'>
                      {item.name}
                    </Typography>
                    <Typography variant={'body2' as any} component='span'>
                      {`${t('last')} ${item.lastRun}`}
                    </Typography>
                  </Stack>
                  <Stack gap={1.5} flexDirection='column'>
                    <TitleAmount>{`(USDT) ${item.investment}`}</TitleAmount>
                    <Box>
                      <ChipStatus label={item.status} className={item.status} />
                    </Box>
                  </Stack>
                </Stack>
                <LabelLastSevenDay
                  variant={'title2Semi' as any}
                  component='p'
                  color={item.lastSevenDays < 0 ? '#D2311B' : '#0F8A6F'}
                >
                  {item.lastSevenDays < 0
                    ? `-${Math.abs(item.lastSevenDays)}%`
                    : `+${Math.abs(item.lastSevenDays)}%`}
                </LabelLastSevenDay>
                <Stack gap={1.2}>
                  <RenderStatusContent
                    status={item.status}
                    handleOpenEditCapital={handleOpenEditCapital}
                    t={t}
                  />
                </Stack>
              </Box>
            </CardWhiteShadow>
          ))
        )}
      </Stack>
      <AppModal width={380} open={editCapital} onClose={handleCloseEditCapital}>
        <Box>
          <Stack flexDirection='column' gap={3}>
            <Typography variant={'h5' as any} component='p' align='center'>
              {t('edit_capital')}
            </Typography>
            <Stack flexDirection='column' gap={3}>
              <LabelNameBot>Bot Name</LabelNameBot>
              <Stack flexDirection='column' gap={1.5}>
                <Stack justifyContent='space-between'>
                  <LabelMount>{t('amount')}</LabelMount>
                  <LabelBalance>Balance: 1,000 USDT</LabelBalance>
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
              <BtnModalSave variant='contained' disabled={!inputValueCapital}>
                {t('save')}
              </BtnModalSave>
            </Stack>
          </Stack>
        </Box>
      </AppModal>
    </Box>
  );
}
