import { AppModal } from '@/components/modal/AppModal';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useVisible } from '@/hooks/UseVisible';
import {
  Button,
  InputBase,
  MenuItem,
  Select,
  Stack,
  styled,
} from '@mui/material';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 42,
}));

const PlaceholderApiName = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: 6,
  '& input': { height: 38 },
}));
const LabelAlgorithm = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const LabelDescrible = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const PlaceholderWriteSomething = styled(InputBase)(({ theme }) => ({
  width: '100%',
  marginTop: 6,
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  border: '1px solid rgba(127, 133, 150, 0.3)',
  width: 100,
  color: 'black',
}));
const ButtonSave = styled(Button)(({ theme }) => ({
  width: 121,
}));

export function ModalSubmitBot({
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
        <b> {t('title_submit')}</b>
      </Typography>
      <LabelBotName>
        <b>{t('label_bot_name')}</b>
      </LabelBotName>
      <PlaceholderApiName
        style={{ fontWeight: 'bold' }}
        placeholder={'API name'}
      />
      <LabelAlgorithm>
        <b>{t('label_algorithm')}</b>
      </LabelAlgorithm>
      <Select
        MenuProps={{
          className: 'over-header app-select',
        }}
        sx={{
          marginTop: '6px',
          borderRadius: '6px',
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
      <LabelDescrible>
        <b>{t('label_describle')}</b>
      </LabelDescrible>
      <PlaceholderWriteSomething
        multiline
        rows={4}
        style={{ fontWeight: 'bold' }}
        placeholder={t('placedholer_write')}
      />
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 40, padding: '9px 16px ' }}
      >
        <ButtonCancel className='outlined' onClick={onClose}>
          {t('btn_cancel')}
        </ButtonCancel>
        <ButtonSave
          className='custom'
          variant='contained'
          style={{ padding: 0 }}
        >
          {t('title_submit')}
        </ButtonSave>
      </Stack>
    </AppModal>
  );
}
