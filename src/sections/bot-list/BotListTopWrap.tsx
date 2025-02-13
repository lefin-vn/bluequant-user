'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { BotSort } from '@/dto/bot-dto/bot.enum';
import { Sort } from '@/dto/common.dto';
import { GenerateUtil } from '@/utils/generate';
import {
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export function BotListTopWrap({
  orderBy,
  sortBy,
  totalBot = 0,
  callBackSortSelect,
}: {
  callBackSortSelect: (value: BotSort, sortBy?: Sort) => void;
  totalBot: number;
  orderBy: BotSort;
  sortBy: Sort;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    const [orderBy, sortBy] = event.target.value.split('_');
    callBackSortSelect(orderBy as BotSort, sortBy as Sort);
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
            value={`${orderBy}_${sortBy}`}
            onChange={handleChangeSelect}
            // disabled={!totalBot}
          >
            <MenuItem value={`${BotSort.all}_${sortBy}`}>{t('all')}</MenuItem>

            <MenuItem value={`${BotSort.topReturnMonth}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${BotSort.topReturnMonth}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${BotSort.topAum}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'AUM')}
            </MenuItem>
            <MenuItem value={`${BotSort.topAum}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'AUM')}
            </MenuItem>

            <MenuItem value={`${BotSort.topGeneratedFee}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'earnings')}
            </MenuItem>
            <MenuItem value={`${BotSort.topGeneratedFee}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'earnings')}
            </MenuItem>
          </Select>
        </Stack>
      </Stack>
    </CardWhiteShadow>
  );
}
