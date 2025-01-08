'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppCheckbox } from '@/components/input/Checkbox';
import { AlphaStatus, AlphaSort } from '@/dto/alpha-dto/alpha.enum';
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
  sortValue: AlphaSort;
  isChecked?: boolean;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
  enableFilterStatus?: boolean;
  callBackSortSelect: (value: AlphaSort) => void;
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
    callBackSortSelect(event.target.value as AlphaSort);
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
            // disabled={!totalAlpha}
          >
            <MenuItem value={AlphaSort.all}>{t('all')}</MenuItem>
            <MenuItem value={AlphaSort.topReturns}>{t('returns')}</MenuItem>
            <MenuItem value={AlphaSort.topAum}>AUM</MenuItem>
            <MenuItem value={AlphaSort.topPrice}>{t('price')}</MenuItem>
            <MenuItem value={AlphaSort.topGeneratedFee}>
              {t('earnings')}
            </MenuItem>
          </Select>
        </Stack>
        {enableSelectOwner && (
          <Select
            sx={{
              width: 222,
            }}
            value={AlphaSort.all}
            onChange={handleChangeSelect}
            // disabled={!totalAlpha}
          >
            <MenuItem value={AlphaSort.all}>All own/not own</MenuItem>
          </Select>
        )}
      </Stack>
    </CardWhiteShadow>
  );
}
