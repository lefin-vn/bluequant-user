'use client';

import { CardWhiteShadow } from '@/components/Card';
import { AppCheckbox } from '@/components/Checkbox';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export function AlphaListTopWrap({
  sortValue,
  totalAlpha = 0,
  callBackSortSelect,
  enableSelectOwner = false,
  enableCheckSelectAlpha = false,
}: {
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  totalAlpha: number;
  sortValue: GetAlphaPStatisticsSort;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetAlphaPStatisticsSort);
  };

  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Box>
          {enableCheckSelectAlpha && <AppCheckbox partChecked />}
          <Typography
            variant={'body' as any}
            color={'body' as any}
            component='span'
          >
            {t('label_total_alphas', { totalAlpha })}
          </Typography>
        </Box>
        <Stack spacing={2} alignItems='center'>
          <Typography
            variant={'body' as any}
            color={'body' as any}
            component='label'
          >
            {t('label_sort_by')}
          </Typography>
          <Select
            sx={{
              width: 222,
            }}
            value={sortValue}
            onChange={handleChangeSelect}
            disabled={!totalAlpha}
          >
            <MenuItem value={GetAlphaPStatisticsSort.all}>All</MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
              Returns
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topAum}>AUM</MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topPrice}>Price</MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
              Earnings
            </MenuItem>
          </Select>
        </Stack>
        {enableSelectOwner && (
          <Select
            sx={{
              width: 222,
            }}
            value={GetAlphaPStatisticsSort.all}
            onChange={handleChangeSelect}
            disabled={!totalAlpha}
          >
            <MenuItem value={GetAlphaPStatisticsSort.all}>
              All own/not own
            </MenuItem>
          </Select>
        )}
      </Stack>
    </CardWhiteShadow>
  );
}
