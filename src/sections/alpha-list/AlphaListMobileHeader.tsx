import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import {
  GetAlphaPStatisticsSort,
  GetAlphaStatus,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useVisible } from '@/hooks/UseVisible';
import {
  Button,
  MenuItem,
  Modal,
  Select,
  SelectChangeEvent,
  Typography,
  Stack,
  styled,
  inputBaseClasses,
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
  statusAlpha?: GetAlphaStatus;
  handleFilterStatus?: (data: { status: GetAlphaStatus }) => void;
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  formik: any;
  isFormBotProcess?: boolean;
}

export function AlphaListMobileHeader({
  sortValue,
  totalAlpha = 0,
  callBackSortSelect,
  statusAlpha,
  handleFilterStatus,
  formik,
  isFormBotProcess = false,
}: IAlphaListMobileHeader) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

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
            <Select value={statusAlpha} onChange={handleFilterStatusFC}>
              <MenuItem value={GetAlphaStatus.APPROVE}>
                {t('approval')}
              </MenuItem>
              <MenuItem value={GetAlphaStatus.CREATED}>{t('created')}</MenuItem>
              <MenuItem value={GetAlphaStatus.PENDING}>{t('pending')}</MenuItem>
              <MenuItem value={GetAlphaStatus.REJECT}>{t('reject')}</MenuItem>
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
