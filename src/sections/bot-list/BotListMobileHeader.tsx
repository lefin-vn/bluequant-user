import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { BotSort } from '@/dto/bot-dto/bot.enum';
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

export function BotListMobileHeader({
  sortValue,
  totalBot = 0,
  callBackSortSelect,
  formik,
}: {
  callBackSortSelect: (value: BotSort) => void;
  totalBot: number;
  sortValue: BotSort;
  formik: any;
}) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    callBackSortSelect(event.target.value as BotSort);
  };

  return (
    <Fragment>
      <AppGrid xs={12}>
        <Typography variant={'body2' as any} color='#6F767E' component='span'>
          {t('total_bots', { totalBot })}
        </Typography>
        <StackFilter spacing={2}>
          <FilterBtn variant='outlined' onClick={() => toggleBtnFilter()}>
            <AppSvgIcon width={22} height={16} icon={<FilterSvg />} />
          </FilterBtn>
          <Select
            sx={{
              [`& .${inputBaseClasses.input}`]: {
                background: '#F9F9F9',
              },
            }}
            value={sortValue || BotSort.topReturns}
            onChange={handleChangeSelect}
            // disabled={!totalBot}
          >
            <MenuItem value={BotSort.all}>All</MenuItem>
            <MenuItem value={BotSort.topReturns}>Returns</MenuItem>
            <MenuItem value={BotSort.topAum}>AUM</MenuItem>
            <MenuItem value={BotSort.topPrice}>Price</MenuItem>
            <MenuItem value={BotSort.topGeneratedFee}>Earnings</MenuItem>
          </Select>
        </StackFilter>
      </AppGrid>

      {showModalFilter && (
        <Modal
          open={showModalFilter}
          onClose={toggleBtnFilter}
          aria-labelledby='modal-modal-title'
          aria-describedby='modal-modal-description'
        >
          <FormSearchBots formik={formik} toggleBtnFilter={toggleBtnFilter} />
        </Modal>
      )}
    </Fragment>
  );
}
