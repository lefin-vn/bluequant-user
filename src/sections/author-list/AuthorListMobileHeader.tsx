import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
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
  sortValue: GetUserPStatisticsSort;
  totalUser: number;
  callBackSortSelect: (value: GetUserPStatisticsSort) => void;
  formik: any;
  isFormBotProcess?: boolean;
}

export function AuthorListMobileHeader({
  sortValue,
  totalUser = 0,
  callBackSortSelect,
  formik,
  isFormBotProcess = false,
}: IAlphaListMobileHeader) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as GetUserPStatisticsSort);
  };
  return (
    <Fragment>
      <AppGrid xs={12}>
        {!isFormBotProcess && (
          <Typography variant={'body2' as any} color='#6F767E' component='span'>
            Total {totalUser}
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
            value={sortValue || GetUserPStatisticsSort.topReturns}
            onChange={handleChangeSelect}
          >
            <MenuItem value={GetUserPStatisticsSort.botAum}>Bot AUM</MenuItem>
            <MenuItem value={GetUserPStatisticsSort.alphaAum}>
              Alpha AUM
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topWithdraw}>
              Total Withdraw
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topDeposit}>
              Total Deposit
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topGeneratedFee}>
              Earnings
            </MenuItem>
            <MenuItem value={GetUserPStatisticsSort.topReturns}>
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
