import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/use-visible';
import { Stack, styled, Box } from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';

const BoxBotName = styled('div')(({ theme }) => ({
  width: '100%',
  height: 257,
  borderRadius: '8px',
  border: '1px solid #EFEFEF',
  background: 'white',
  padding: '16px',
  marginTop: 16,
}));
const LabelBotName = styled('div')(({ theme }) => ({
  fontSize: 14,
}));
const LabelUsdt = styled('div')(({ theme }) => ({
  fontSize: 14,
}));
const ButtonClose = styled(Button)(({ theme }) => ({
  width: 70,
  height: 40,
  marginTop: 24,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  borderRadius: '10px',
  color: '#22252D',
  padding: '9px 16px ',
}));
export function ModalListOfInvestments() {
  const t = useTranslations('index');
  const {
    open: visibleModalListOfInvestments,
    handleOpen: openModalListOfInvestments,
    handleClose: closeModalListOfInvestments,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalListOfInvestments}>
        {t('list_of_investments')}
      </Button>
      <AppModal open={true} width={371} onClose={closeModalListOfInvestments}>
        <Typography
          id='title'
          variant='h5'
          component='h1'
          style={{ fontSize: 24, textAlign: 'center' }}
        >
          {t('list_of_investments')}
        </Typography>
        <Box className='main-modal-content'>
          <BoxBotName>
            <div style={{ width: '100%', padding: '12px' }}>
              <Stack justifyContent='space-between'>
                <LabelBotName> {t('bot_name')}</LabelBotName>
                <LabelUsdt>
                  <b>USDT 50,000</b>
                </LabelUsdt>
              </Stack>
            </div>
            <div
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                background: '#F4F4F4',
              }}
            >
              <Stack justifyContent='space-between'>
                <LabelBotName> {t('bot_name')}</LabelBotName>{' '}
                <LabelUsdt>
                  <b>USDT 50,000</b>{' '}
                </LabelUsdt>
              </Stack>
            </div>
            <div style={{ width: '100%', padding: '12px' }}>
              <Stack justifyContent='space-between'>
                <LabelBotName> {t('bot_name')}</LabelBotName>{' '}
                <LabelUsdt>
                  <b>USDT 50,000</b>{' '}
                </LabelUsdt>
              </Stack>
            </div>
            <div style={{ width: '100%', padding: '12px' }}>
              <Stack justifyContent='space-between'>
                <LabelBotName> {t('bot_name')}</LabelBotName>{' '}
                <LabelUsdt>
                  <b>USDT 50,000</b>{' '}
                </LabelUsdt>
              </Stack>
            </div>
            <div style={{ width: '100%', padding: '12px' }}>
              <Stack justifyContent='space-between'>
                <LabelBotName> {t('bot_name')}</LabelBotName>{' '}
                <LabelUsdt>
                  <b>USDT 50,000</b>{' '}
                </LabelUsdt>
              </Stack>
            </div>
          </BoxBotName>
        </Box>
        <Stack justifyContent={'center'}>
          <ButtonClose
            onClick={closeModalListOfInvestments}
            style={{ fontSize: '14' }}
          >
            <b> {t('close')}</b>
          </ButtonClose>
        </Stack>
      </AppModal>
    </div>
  );
}
