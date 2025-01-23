import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/use-visible';
import { InputBase, Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const BoxBotName = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '9px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  marginTop: 24,
  padding: '12px 16px ',
}));

const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 20,
}));
const LabelAmount = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));
const LabelBalance = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));

const BoxFour = styled('div')(({ theme }) => ({
  overflow: 'hidden',
  width: '100%',
  borderRadius: '6px',
  border: '1px solid #2A85FF',
  background: '#F4F4F4',
  marginTop: 12,
}));

const PlaceholderUsdt = styled(InputBase)(({ theme }) => ({
  width: '100%',
  '& input': { height: 36, borderRadius: 'unset', background: 'white' },
}));

const LabelUsdt = styled('div')(({ theme }) => ({
  fontSize: 14,
  borderRadius: '6px',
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

export function ModalAddCapital() {
  const t = useTranslations('index');
  const {
    open: visibleModalAddCapital,
    handleOpen: openModalAddCapital,
    handleClose: closeModalAddCapital,
  } = useVisible();
  return (
    <div>
      <AppModal open={visibleModalAddCapital} onClose={closeModalAddCapital}>
        <Typography
          id='title'
          variant='h5'
          component='h1'
          style={{ textAlign: 'center' }}
        >
          {/* <b> {t('title')}</b> */}
        </Typography>
        <BoxBotName>
          <LabelBotName>
            <b>{t('bot_name')}</b>
          </LabelBotName>
        </BoxBotName>
        <Stack justifyContent='space-between'>
          <LabelAmount>
            <b>{t('amount')}</b>
          </LabelAmount>
          <LabelBalance>Balance: 1,000 USDT</LabelBalance>
        </Stack>
        <BoxFour>
          <Stack>
            <LabelUsdt>USDT</LabelUsdt>
            <PlaceholderUsdt></PlaceholderUsdt>
          </Stack>
        </BoxFour>
        <Stack
          justifyContent='center'
          alignItems='center'
          spacing={2}
          style={{ marginTop: 24 }}
        >
          <ButtonCancel variant='outlined' onClick={closeModalAddCapital}>
            {t('cancel')}
          </ButtonCancel>
          <ButtonSave
            className='custom'
            variant='contained'
            onClick={openModalAddCapital}
          >
            {t('save')}
          </ButtonSave>
        </Stack>
      </AppModal>
      <Button onClick={openModalAddCapital}>{t('add_more_capital')}</Button>
    </div>
  );
}
