'use client';

import { CardWhiteShadow } from '@/components/Card';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import {
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export function BotListTopWrap({
  sortValue,
  totalBot = 0,
  callBackSortSelect,
}: {
  callBackSortSelect: (value: GetBotPStatisticsSort) => void;
  totalBot: number;
  sortValue: GetBotPStatisticsSort;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetBotPStatisticsSort);
  };

  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Typography
          variant={'body' as any}
          color={'body' as any}
          component='span'
        >
          {t('label_total_bots', { totalBot })}
        </Typography>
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
            disabled={!totalBot}
          >
            <MenuItem value={GetBotPStatisticsSort.all}>All</MenuItem>
            <MenuItem value={GetBotPStatisticsSort.topReturns}>
              Returns
            </MenuItem>
            <MenuItem value={GetBotPStatisticsSort.topAum}>AUM</MenuItem>
            <MenuItem value={GetBotPStatisticsSort.topPrice}>Price</MenuItem>
            <MenuItem value={GetBotPStatisticsSort.topGeneratedFee}>
              Earnings
            </MenuItem>
          </Select>
        </Stack>
      </Stack>
    </CardWhiteShadow>
  );
}
