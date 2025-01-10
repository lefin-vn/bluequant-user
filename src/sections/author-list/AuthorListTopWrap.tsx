'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppCheckbox } from '@/components/input/Checkbox';
import { Sort } from '@/dto/common.dto';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
import { GenerateUtil } from '@/utils/generate';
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
  orderBy,
  totalUser = 0,
  callBackSortSelect,
  sortBy,
  enableSelectOwner = false,
  enableCheckSelectAlpha = false,
}: {
  callBackSortSelect: (value: GetUserPStatisticsSort, sortBy?: Sort) => void;
  totalUser: number;
  orderBy: GetUserPStatisticsSort;
  sortBy: Sort;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
}) {
  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    const [orderBy, sortBy] = event.target.value.split('_');

    callBackSortSelect(orderBy as GetUserPStatisticsSort, sortBy as Sort);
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
            value={`${orderBy}_${sortBy}`}
            onChange={handleChangeSelect}
          >
            <MenuItem value={`${GetUserPStatisticsSort.all}_${sortBy}`}>
              {t('all')}
            </MenuItem>

            <MenuItem value={`${GetUserPStatisticsSort.botAum}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'bot_aum')}
            </MenuItem>
            <MenuItem value={`${GetUserPStatisticsSort.botAum}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'bot_aum')}
            </MenuItem>
            <MenuItem value={`${GetUserPStatisticsSort.alphaAum}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'alpha_aum')}
            </MenuItem>
            <MenuItem value={`${GetUserPStatisticsSort.alphaAum}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'alpha_aum')}
            </MenuItem>
            <MenuItem
              value={`${GetUserPStatisticsSort.topAlphaAnnualizedReturn}_${Sort.DESC}`}
            >
              {GenerateUtil.highestMsg(t, 'alpha_annualized_return')}
            </MenuItem>
            <MenuItem
              value={`${GetUserPStatisticsSort.topAlphaAnnualizedReturn}_${Sort.ASC}`}
            >
              {GenerateUtil.lowestMsg(t, 'alpha_annualized_return')}
            </MenuItem>
            <MenuItem
              value={`${GetUserPStatisticsSort.topBotAnnualizedReturn}_${Sort.DESC}`}
            >
              {GenerateUtil.highestMsg(t, 'bot_annualized_return')}
            </MenuItem>
            <MenuItem
              value={`${GetUserPStatisticsSort.topBotAnnualizedReturn}_${Sort.ASC}`}
            >
              {GenerateUtil.lowestMsg(t, 'bot_annualized_return')}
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
