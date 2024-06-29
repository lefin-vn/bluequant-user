import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useVisible } from '@/hooks/use-visible';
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
  callBackSortSelect: (value: GetAlphaPStatisticsSort) => void;
  formik: any;
  isFormBotProcess?: boolean;
}

export function AuthorListMobileHeader({
  sortValue,
  totalAlpha = 0,
  callBackSortSelect,
  formik,
  isFormBotProcess = false,
}: IAlphaListMobileHeader) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetAlphaPStatisticsSort);
  };
  return (
    <Fragment>
      <AppGrid xs={12}>
        {!isFormBotProcess && (
          <Typography variant={'body2' as any} color='#6F767E' component='span'>
            Total 10
          </Typography>
        )}

        <StackFilter spacing={2} alignItems='center'>
          <FilterBtn variant='outlined' onClick={() => toggleBtnFilter()}>
            <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
          </FilterBtn>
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
            <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
              Bot AUM
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topAum}>
              {' '}
              Alpha AUM
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topPrice}>
              Earnings
            </MenuItem>
            <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
              Returns
            </MenuItem>
          </Select>
        </StackFilter>
      </AppGrid>
      <Modal open={showModalFilter} onClose={toggleBtnFilter}>
        <FormSearchAuthor formik={formik} toggleBtnFilter={toggleBtnFilter} />
      </Modal>
    </Fragment>
  );
}
