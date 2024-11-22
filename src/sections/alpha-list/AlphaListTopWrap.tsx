'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppCheckbox } from '@/components/input/Checkbox';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

export interface IAlphaListTopWarp {
  totalAlpha: number;
  statusAlpha?: AlphaStatus;
  sortValue: GetAlphaPStatisticsSort;
  isChecked?: boolean;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
  enableFilterStatus?: boolean;
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  callbackChangeStatus?: (status: AlphaStatus) => void;
  callBackSelect?: (value: boolean) => void;
}

export function AlphaListTopWrap({
  sortValue,
  statusAlpha,
  totalAlpha = 0,
  isChecked = false,
  enableSelectOwner = false,
  enableCheckSelectAlpha = false,
  enableFilterStatus = true,
  callbackChangeStatus,
  callBackSortSelect,
  callBackSelect,
}: IAlphaListTopWarp) {
  const t = useTranslations('index');
  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetAlphaPStatisticsSort);
  };
  const onChangeStatus = (event: SelectChangeEvent) => {
    callbackChangeStatus &&
      callbackChangeStatus(event.target.value as AlphaStatus);
  };

  const handleCheck = (value) => {
    callBackSelect && callBackSelect(value);
  };

  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
      <Stack justifyContent='space-between' alignItems='center'>
        <Box>
          {enableCheckSelectAlpha && (
            <AppCheckbox onChange={handleCheck} isChecked={isChecked} />
          )}
          <Typography
            variant={'body' as any}
            color={'body' as any}
            component='span'
          >
            {t('total_alphas_val', { value: totalAlpha })}
          </Typography>
        </Box>
        <Stack spacing={2} alignItems='center'>
          {callbackChangeStatus && enableFilterStatus && (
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
                onChange={onChangeStatus}
              >
                <MenuItem value={AlphaStatus.ALL}>{t('all')}</MenuItem>
                <MenuItem value={AlphaStatus.APPROVE}>{t('approval')}</MenuItem>
                <MenuItem value={AlphaStatus.PENDING}>{t('pending')}</MenuItem>
                <MenuItem value={AlphaStatus.REJECT}>{t('reject')}</MenuItem>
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
