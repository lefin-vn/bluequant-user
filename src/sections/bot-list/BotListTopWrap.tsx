'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { BotSort } from '@/dto/bot-dto/bot.enum';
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
  callBackSortSelect: (value: BotSort) => void;
  totalBot: number;
  sortValue: BotSort;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as BotSort);
  };

  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Typography
          variant={'body' as any}
          color={'body' as any}
          component='span'
        >
          {t('total_bots', { totalBot })}
        </Typography>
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
            // disabled={!totalBot}
          >
            <MenuItem value={BotSort.all}>All</MenuItem>
            <MenuItem value={BotSort.topReturns}>Returns</MenuItem>
            <MenuItem value={BotSort.topAum}>AUM</MenuItem>
            <MenuItem value={BotSort.topPrice}>Price</MenuItem>
            <MenuItem value={BotSort.topGeneratedFee}>Earnings</MenuItem>
          </Select>
        </Stack>
      </Stack>
    </CardWhiteShadow>
  );
}
