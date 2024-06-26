'use client';

import { CardWhiteShadow } from '@/components/Card';
import { AppCheckbox } from '@/components/Checkbox';
import {
  GetAlphaPStatisticsSort,
  GetAlphaStatus,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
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
  statusAlpha,
  totalAlpha = 0,
  handleFilterStatus,
  callBackSortSelect,
  enableSelectOwner = false,
  enableCheckSelectAlpha = false,
}: {
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  totalAlpha: number;
  handleFilterStatus?: (data: { status: GetAlphaStatus }) => void;
  statusAlpha?: GetAlphaStatus;
  sortValue: GetAlphaPStatisticsSort;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
}) {
  const t = useTranslations('index');
  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetAlphaPStatisticsSort);
  };
  const handleFilterStatusFC = (event: SelectChangeEvent) => {
    handleFilterStatus &&
      handleFilterStatus({
        status: event.target.value as GetAlphaStatus,
      });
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
            {t('total_alphas_val', { value: totalAlpha })}
          </Typography>
        </Box>
        <Stack spacing={2} alignItems='center'>
          {statusAlpha && (
            <>
              <Typography
                variant={'body' as any}
                color={'body' as any}
                component='label'
              >
                {t('status')}
              </Typography>
              <Select
                sx={{
                  width: 111,
                }}
                value={statusAlpha}
                onChange={handleFilterStatusFC}
              >
                <MenuItem value={GetAlphaStatus.APPROVE}>
                  {t('approval')}
                </MenuItem>
                <MenuItem value={GetAlphaStatus.CREATED}>
                  {t('created')}
                </MenuItem>
                <MenuItem value={GetAlphaStatus.PENDING}>
                  {t('pending')}
                </MenuItem>
                <MenuItem value={GetAlphaStatus.REJECT}>{t('reject')}</MenuItem>
              </Select>
            </>
          )}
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
            disabled={!totalAlpha}
          >
            <MenuItem value={GetAlphaPStatisticsSort.all}>{t('all')}</MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
              {t('returns')}
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topAum}>AUM</MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topPrice}>
              {t('price')}
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
              {t('earnings')}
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
