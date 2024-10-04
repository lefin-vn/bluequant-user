import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { useVisible } from '@/hooks/use-visible';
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
  sortValue: GetAlphaPStatisticsSort;
  totalAlpha: number;
  statusAlpha?: AlphaStatus;
  formik: any;
  isFormBotProcess?: boolean;
  callbackChangeStatus?: (status: AlphaStatus) => void;
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  handleSelectAll?: (value: boolean) => void;
  isChecked?: boolean;
}

export function AlphaListMobileHeader({
  sortValue,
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
    callBackSortSelect(event.target.value as GetAlphaPStatisticsSort);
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
            value={sortValue || GetAlphaPStatisticsSort.topReturns}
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
        </StackFilter>
      </AppGrid>
      <Modal open={showModalFilter} onClose={toggleBtnFilter}>
        <FormSearchAlphas formik={formik} toggleBtnFilter={toggleBtnFilter} />
      </Modal>
    </Fragment>
  );
}
