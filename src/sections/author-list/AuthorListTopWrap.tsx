'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppCheckbox } from '@/components/input/Checkbox';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export function AuthorListTopWrap({
  sortValue,
  totalUser = 0,
  callBackSortSelect,
  enableSelectOwner = false,
  enableCheckSelectAlpha = false,
}: {
  callBackSortSelect: (value: GetUserPStatisticsSort) => void;
  totalUser: number;
  sortValue: GetUserPStatisticsSort;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetUserPStatisticsSort);
  };

  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5 }}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Box>
          {enableCheckSelectAlpha && <AppCheckbox partChecked />}
          <Typography
            variant={'body' as any}
            color={'body' as any}
            component='span'
          >
            Total {totalUser}
          </Typography>
        </Box>
        <Stack spacing={2} alignItems='center'>
          <Typography
            variant={'body' as any}
            color={'body' as any}
            component='label'
          >
            {t('sort_by')}
          </Typography>
          <Select
            sx={{
              width: 222,
            }}
            value={sortValue}
            onChange={handleChangeSelect}
          >
            <MenuItem value={GetUserPStatisticsSort.botAum}>Bot AUM</MenuItem>
            <MenuItem value={GetUserPStatisticsSort.alphaAum}>
              Alpha AUM
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topWithdraw}>
              Total Withdraw
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topDeposit}>
              Total Deposit
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topGeneratedFee}>
              Earnings
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topReturns}>
              Returns
            </MenuItem>
          </Select>
        </Stack>
        {enableSelectOwner && (
          <Select
            sx={{
              width: 222,
            }}
            value={GetUserPStatisticsSort.all}
            onChange={handleChangeSelect}
          >
            <MenuItem value={GetUserPStatisticsSort.all}>
              All own/not own
            </MenuItem>
          </Select>
        )}
      </Stack>
    </CardWhiteShadow>
  );
}
