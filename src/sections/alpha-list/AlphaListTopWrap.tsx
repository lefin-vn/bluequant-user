'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppCheckbox } from '@/components/input/Checkbox';
import { AlphaStatus, AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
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

export interface IAlphaListTopWarp {
  totalAlpha: number;
  statusAlpha?: AlphaStatus;
  orderBy: AlphaSort;
  sortBy: Sort;
  isChecked?: boolean;
  enableSelectOwner?: boolean;
  enableCheckSelectAlpha?: boolean;
  enableFilterStatus?: boolean;
  callBackSortSelect: (value: AlphaSort, sortBy?: Sort) => void;
  callbackChangeStatus?: (status: AlphaStatus) => void;
  callBackSelect?: (value: boolean) => void;
}

export function AlphaListTopWrap({
  orderBy,
  sortBy,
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
    const [orderBy, sortBy] = event.target.value.split('_');
    callBackSortSelect(orderBy as AlphaSort, sortBy as Sort);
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
            value={`${orderBy}_${sortBy}`}
            onChange={handleChangeSelect}
            // disabled={!totalAlpha}
          >
            <MenuItem value={`${AlphaSort.all}_${sortBy}`}>{t('all')}</MenuItem>

            <MenuItem value={`${AlphaSort.topReturnMonth}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topReturnMonth}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topAum}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'AUM')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topAum}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'AUM')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topPrice}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'price')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topPrice}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'price')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topGeneratedFee}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'earnings')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topGeneratedFee}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'earnings')}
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
