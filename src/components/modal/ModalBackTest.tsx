import { AppModal } from '@/components/modal/AppModal';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { Button, MenuItem, Select, Stack, styled } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
const LabelAlgorithm = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 42,
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 100,
}));

const ButtonSave = styled(Button)(({ theme }) => ({
  width: 121,
}));
export function ModalBackTest({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: any;
}) {
  const t = useTranslations('index');

  return (
    <AppModal open={open} onClose={onClose}>
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center', fontSize: 40 }}
      >
        <b> {t('title_back_test')}</b>
      </Typography>
      <LabelAlgorithm>
        <b>{t('label_algorithm')}</b>
      </LabelAlgorithm>
      <Select
        MenuProps={{
          className: 'over-header app-select',
        }}
        sx={{
          marginTop: '6px',
        }}
        defaultValue={GetAlphaPStatisticsSort.all}
      >
        <MenuItem value={GetAlphaPStatisticsSort.all}>
          <b>Algorithm #2</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topReturns}>BBBB</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topAum}>CCCC</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topPrice}>DDD</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>E</MenuItem>
      </Select>
      <br />
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 40, padding: '9px 16px ' }}
      >
        <ButtonCancel variant='outlined' onClick={onClose}>
          {t('btn_cancel')}
        </ButtonCancel>
        <ButtonSave
          className='custom'
          variant='contained'
          style={{ padding: 0 }}
        >
          {t('btn_run_bot')}
        </ButtonSave>
      </Stack>
    </AppModal>
  );
}
