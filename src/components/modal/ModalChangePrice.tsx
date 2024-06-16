import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import {
  Checkbox,
  FormControlLabel,
  InputBase,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const BoxAlphaName = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: 9,
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  marginTop: 24,
  padding: '12px 16px ',
}));
const LabelAlphaName = styled('div')(({ theme }) => ({
  fontSize: 20,
}));
const LabelAlpha = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const BoxFour = styled('div')(({ theme }) => ({
  overflow: 'hidden',
  width: '100%',
  borderRadius: '6px',
  border: '2px solid #2A85FF',
  background: '#F4F4F4',
  marginTop: '12px',
}));
const PlaceholderUsdt = styled(InputBase)(({ theme }) => ({
  width: '100%',
  '& input': { height: 36, borderRadius: 'unset', background: 'white' },
}));
const LabelUsdt = styled('div')(({ theme }) => ({
  fontSize: '14px',
  width: 63,
  background: '#F4F4F4',
  margin: 'auto',
  padding: '6px 13px ',
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 100,
}));
const ButtonSave = styled(Button)(({ theme }) => ({
  width: 100,
}));

export function ModalChangePrice() {
  const t = useTranslations('index');
  const {
    open: visibleModalChangePrice,
    handleOpen: openModalChangePrice,
    handleClose: closeModalChangePrice,
  } = useVisible();
  return (
    <div>
      <AppModal open={visibleModalChangePrice} onClose={closeModalChangePrice}>
        <Typography
          id='title'
          variant='h5'
          component='h1'
          style={{ textAlign: 'center' }}
        >
          <b>{t('title_change_price')}</b>
        </Typography>
        <BoxAlphaName>
          <LabelAlphaName>
            <b>{t('label_alpha_name')}</b>
          </LabelAlphaName>
        </BoxAlphaName>
        <LabelAlpha>
          <b>{t('label_alpha_price')}</b>
        </LabelAlpha>
        <BoxFour>
          <Stack>
            <LabelUsdt>{t('label_usdt')}</LabelUsdt>
            <PlaceholderUsdt></PlaceholderUsdt>
          </Stack>
        </BoxFour>
        <FormControlLabel
          style={{
            marginTop: 40,
          }}
          control={
            <Checkbox
              defaultChecked
              style={{
                color: 'rgba(127, 133, 150, 0.3)',
              }}
            />
          }
          label={
            <span style={{ fontWeight: 'bold' }}>{t('label_i_agree')}</span>
          }
        ></FormControlLabel>
        <Stack
          justifyContent='center'
          alignItems='center'
          spacing={2}
          style={{ marginTop: 12 }}
        >
          <ButtonCancel variant='outlined' onClick={closeModalChangePrice}>
            {t('btn_cancel')}
          </ButtonCancel>
          <ButtonSave
            className='custom'
            variant='contained'
            onClick={openModalChangePrice}
          >
            {t('btn_save')}
          </ButtonSave>
        </Stack>
      </AppModal>
      <Button onClick={openModalChangePrice}>Open Change</Button>
    </div>
  );
}
