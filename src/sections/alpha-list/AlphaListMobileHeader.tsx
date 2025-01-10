import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { AlphaStatus, AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { useVisible } from '@/hooks/use-visible';
import { GenerateUtil } from '@/utils/generate';
import {
  Button,
  inputBaseClasses,
  MenuItem,
  Modal,
  Select,
  SelectChangeEvent,
  Stack,
  styled,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

const FilterBtn = styled(Button)(({ theme }) => ({
  padding: '5px !important',
  minWidth: 40,
  background: '#F9F9F9',
}));

const StackFilter = styled(Stack)(({ theme }) => ({
  marginTop: '12px',
})) as typeof Stack;

export interface IAlphaListMobileHeader {
  orderBy: AlphaSort;
  sortBy: Sort;
  totalAlpha: number;
  statusAlpha?: AlphaStatus;
  formik: any;
  isFormBotProcess?: boolean;
  callbackChangeStatus?: (status: AlphaStatus) => void;
  callBackSortSelect: (value: AlphaSort) => void;
  handleSelectAll?: (value: boolean) => void;
  isChecked?: boolean;
}

export function AlphaListMobileHeader({
  sortBy,
  orderBy,
  totalAlpha = 0,
  statusAlpha,
  formik,
  isFormBotProcess = false,
  callBackSortSelect,
  callbackChangeStatus,
}: IAlphaListMobileHeader) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as AlphaSort);
  };

  const onChangeStatus = (event: SelectChangeEvent) => {
    callbackChangeStatus &&
      callbackChangeStatus(event.target.value as AlphaStatus);
  };

  return (
    <Fragment>
      <AppGrid xs={12}>
        {!isFormBotProcess && (
          <Typography variant={'body2' as any} color='#6F767E' component='span'>
            {t('total_alphas_val', { value: totalAlpha })}
          </Typography>
        )}

        <StackFilter spacing={2} alignItems='center'>
          <FilterBtn variant='outlined' onClick={() => toggleBtnFilter()}>
            <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
          </FilterBtn>
          {statusAlpha && (
            <Select value={statusAlpha} onChange={onChangeStatus}>
              <MenuItem value={AlphaStatus.ALL}>{t('all')}</MenuItem>
              <MenuItem value={AlphaStatus.APPROVE}>{t('approval')}</MenuItem>
              <MenuItem value={AlphaStatus.PENDING}>{t('pending')}</MenuItem>
              <MenuItem value={AlphaStatus.REJECT}>{t('reject')}</MenuItem>
            </Select>
          )}
          <Select
            sx={{
              [`& .${inputBaseClasses.input}`]: {
                background: '#F9F9F9',
              },
            }}
            value={`${orderBy}_${sortBy}`}
            onChange={handleChangeSelect}
          >
            <MenuItem value={`${AlphaSort.all}_${sortBy}`}>{t('all')}</MenuItem>

            <MenuItem value={`${AlphaSort.topReturns}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${AlphaSort.topReturns}_${Sort.ASC}`}>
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
        </StackFilter>
      </AppGrid>
      <Modal open={showModalFilter} onClose={toggleBtnFilter}>
        <FormSearchAlphas formik={formik} toggleBtnFilter={toggleBtnFilter} />
      </Modal>
    </Fragment>
  );
}
