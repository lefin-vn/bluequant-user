import { FormSearchAlphas } from '@/components/form/FormSearchAlpha';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
import { useVisible } from '@/hooks/use-visible';
import { GenerateUtil } from '@/utils/generate';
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
  orderBy: GetUserPStatisticsSort;
  sortBy: Sort;
  totalUser: number;
  callBackSortSelect: (value: GetUserPStatisticsSort, sortBy?: Sort) => void;
  formik: any;
  isFormBotProcess?: boolean;
}

export function AuthorListMobileHeader({
  orderBy,
  sortBy,
  totalUser = 0,
  callBackSortSelect,
  formik,
  isFormBotProcess = false,
}: IAlphaListMobileHeader) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    const [orderBy, sortBy] = event.target.value.split('_');
    callBackSortSelect(orderBy as GetUserPStatisticsSort, sortBy as Sort);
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
        </StackFilter>
      </AppGrid>
      <Modal open={showModalFilter} onClose={toggleBtnFilter}>
        <FormSearchAuthor formik={formik} toggleBtnFilter={toggleBtnFilter} />
      </Modal>
    </Fragment>
  );
}
