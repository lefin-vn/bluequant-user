import { FormSearchBots } from '@/components/form/FormSearchBot';
import { AppGrid } from '@/components/Grid';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FilterSvg } from '@/components/svgs/Filter';
import { BotSort } from '@/dto/bot-dto/bot.enum';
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

export function BotListMobileHeader({
  sortBy,
  orderBy,
  totalBot = 0,
  callBackSortSelect,
  formik,
}: {
  callBackSortSelect: (value: BotSort, sortBy?: Sort) => void;
  totalBot: number;
  orderBy: BotSort;
  sortBy: Sort;
  formik: any;
}) {
  const { open: showModalFilter, handleToggle: toggleBtnFilter } = useVisible();

  const t = useTranslations('index');

  const handleChangeSelect = (event: SelectChangeEvent) => {
    const [orderBy, sortBy] = event.target.value.split('_');
    callBackSortSelect(orderBy as BotSort, sortBy as Sort);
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
            value={`${orderBy}_${sortBy}`}
            onChange={handleChangeSelect}
            // disabled={!totalBot}
          >
            <MenuItem value={`${BotSort.all}_${sortBy}`}>{t('all')}</MenuItem>

            <MenuItem value={`${BotSort.topReturns}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${BotSort.topReturns}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'returns')}
            </MenuItem>
            <MenuItem value={`${BotSort.topAum}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'AUM')}
            </MenuItem>
            <MenuItem value={`${BotSort.topAum}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'AUM')}
            </MenuItem>

            <MenuItem value={`${BotSort.topGeneratedFee}_${Sort.DESC}`}>
              {GenerateUtil.highestMsg(t, 'earnings')}
            </MenuItem>
            <MenuItem value={`${BotSort.topGeneratedFee}_${Sort.ASC}`}>
              {GenerateUtil.lowestMsg(t, 'earnings')}
            </MenuItem>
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
