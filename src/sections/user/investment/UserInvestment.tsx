import { CardWhiteShadow } from '@/components/Card';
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

const TitleTotal = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;
const LabelAmount = styled(Typography)(() => ({
  fontWeight: 500,
  fontSize: 32,
  lineHeight: '38px',
}));
const InvestmentCardWhiteShadow = styled(CardWhiteShadow)(() => ({
  padding: 24,
  borderRadius: 8,
})) as typeof CardWhiteShadow;

export function UserInvestment() {
  const [status, setStatus] = React.useState('All');

  const t = useTranslations('index');

  const handleChangeSelectStatus = (event: SelectChangeEvent) => {
    setStatus(event.target.value as string);
  };
  return (
    <InvestmentCardWhiteShadow>
      <Stack justifyContent='space-between' alignItems='center'>
        <Stack flexDirection='column' gap={3}>
          <Typography variant={'h5' as any} component='span'>
            {t('title_invest')}
          </Typography>
          <Select
            sx={{
              width: 222,
            }}
            value={status}
            onChange={handleChangeSelectStatus}
            defaultValue='All'
          >
            <MenuItem value='All'>{t('select_all')}</MenuItem>
            <MenuItem value='Running'>{t('select_running')}</MenuItem>
            <MenuItem value='Stoped'>{t('select_stoped')}</MenuItem>
          </Select>
        </Stack>
        <Stack flexDirection='column' gap={0.5}>
          <TitleTotal component='span'>{t('title_total_invest')}</TitleTotal>
          <LabelAmount>10,000 USDT</LabelAmount>
        </Stack>
      </Stack>
      <UserInvestmentTable />
    </InvestmentCardWhiteShadow>
  );
}
