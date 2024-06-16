import { AppModal } from '@/components/modal/AppModal';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { useVisible } from '@/hooks/UseVisible';
import { InputBase, MenuItem, Select, Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';

import { AppSvgIcon } from '../icon/SvgIcon';
import { IconCopySvg } from '../svgs/IconCopy';
import { useTranslations } from 'next-intl';

const TitleCreateApi = styled('h1')(({ theme }) => ({
  fontSize: 24,
  textAlign: 'center',
}));
const Box1 = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '8px',
  padding: '16px',
  background: '#E8EEFC',
  marginTop: 24,
}));
const LabelConnect = styled('div')(({ theme }) => ({
  fontSize: 18,
}));
const LabelLogIn = styled('div')(({ theme }) => ({
  fontSize: 12,
}));
const LabelTurnOn = styled('div')(({ theme }) => ({
  fontSize: 12,
}));
const Box2 = styled('div')(({ theme }) => ({
  width: 165,
  background: '#FFFFFF',
  borderRadius: '6px',
  padding: '7px 8px ',
}));
const LabelNumber = styled('div')(({ theme }) => ({
  fontSize: 12,
}));
const LabelPaste = styled('div')(({ theme }) => ({
  fontSize: 12,
}));
const LabelExchange = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const LabelApiName = styled('div')(({ theme }) => ({
  marginTop: 12,
  fontSize: 14,
}));
const PlaceholderEnterApiName = styled(InputBase)(({ theme }) => ({
  borderRadius: '6px',
  color: '#9A9FA5',
  width: '100%',
  marginTop: 6,

  '& input': { height: 36, background: '#F4F4F4' },
}));
const LabelApiKey = styled('div')(({ theme }) => ({
  marginTop: 14,
  fontSize: 14,
}));
const PlaceholderEnterApiKey = styled(InputBase)(({ theme }) => ({
  borderRadius: '6px',
  color: '#9A9FA5',
  width: '100%',
  marginTop: 6,

  '& input': { background: '#F4F4F4', height: 36 },
}));
const LabelApiSecret = styled('div')(({ theme }) => ({
  marginTop: 14,
  fontSize: 14,
}));
const PlaceholderEnterApiSecret = styled(InputBase)(({ theme }) => ({
  borderRadius: '6px',
  color: '#9A9FA5',
  width: '100%',
  marginTop: 6,
  '& input': { background: '#F4F4F4', height: 36 },
}));
const LabelPassphrase = styled('div')(({ theme }) => ({
  marginTop: 14,
  fontSize: 14,
}));
const PlaceholderApiPassphrase = styled(InputBase)(({ theme }) => ({
  borderRadius: '6px',
  color: '#9A9FA5',
  width: '100%',
  marginTop: 6,
  '& input': { background: '#F4F4F4', height: 36 },
}));
const ButtonCancel = styled(Button)(({ theme }) => ({
  width: 110,
}));
const ButtonCreateApi = styled(Button)(({ theme }) => ({
  width: 110,
}));
export function ModalCreateApi() {
  const t = useTranslations('index');

  const {
    open: visibleModalCreateApi,
    handleOpen: openModalCreateApi,
    handleClose: closeModalCreateApi,
  } = useVisible();

  return (
    <div>
      <Button onClick={openModalCreateApi}>Create Api</Button>
      <AppModal open={visibleModalCreateApi} onClose={closeModalCreateApi}>
        <TitleCreateApi>{t('title')}</TitleCreateApi>
        <Box1>
          <LabelConnect>
            <b>{t('label_connect')}</b>
          </LabelConnect>
          <Stack direction={'column'} spacing={1}>
            <LabelLogIn style={{ marginTop: '8px' }}>
              {t('label_log_in')}
            </LabelLogIn>
            <LabelTurnOn>{t('label_turn_on')}</LabelTurnOn>
          </Stack>
          <Box2 style={{ marginTop: '11px', marginLeft: '19px' }}>
            <Stack alignItems='center' spacing={1}>
              <LabelNumber>{t('label_number')}</LabelNumber>
              <AppSvgIcon width={16} height={16} icon={<IconCopySvg />} />
            </Stack>
          </Box2>
          <LabelPaste style={{ marginTop: '8px' }}>
            {t('label_paste')}
          </LabelPaste>
        </Box1>
        <LabelExchange>
          <b>{t('label_exchange')}</b>
        </LabelExchange>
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
            <b>Binance</b>
          </MenuItem>
          <MenuItem value={GetAlphaPStatisticsSort.topReturns}>BBBB</MenuItem>
          <MenuItem value={GetAlphaPStatisticsSort.topAum}>CCCC</MenuItem>
          <MenuItem value={GetAlphaPStatisticsSort.topPrice}>DDD</MenuItem>
          <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>E</MenuItem>
        </Select>
        <LabelApiName>
          <b>{t('label_api_name')}</b>
        </LabelApiName>
        <PlaceholderEnterApiName
          style={{ fontWeight: 'bold' }}
          placeholder={t('placedholer_enter_name')}
        />
        <LabelApiKey>
          <b>{t('label_api_key')}</b>
        </LabelApiKey>
        <PlaceholderEnterApiKey
          style={{ fontWeight: 'bold' }}
          placeholder={t('placedholer_enter_key')}
        />

        <LabelApiSecret>
          <b>{t('label_api_secret')}</b>
        </LabelApiSecret>
        <PlaceholderEnterApiSecret
          style={{ fontWeight: 'bold' }}
          placeholder={t('placedholer_enter_secret')}
        />
        <LabelPassphrase>
          <b>{t('label_passphrase')}</b>
        </LabelPassphrase>
        <PlaceholderApiPassphrase
          style={{ fontWeight: 'bold' }}
          placeholder={t('placedholer_passphrase')}
        />
        <Stack
          justifyContent='center'
          alignItems='center'
          spacing={2}
          style={{ marginTop: 24 }}
        >
          <ButtonCancel variant='outlined' onClick={closeModalCreateApi}>
            {t('btn_cancel')}
          </ButtonCancel>
          <ButtonCreateApi
            variant='contained'
            className='custom'
            onClick={openModalCreateApi}
          >
            {t('btn_create')}
          </ButtonCreateApi>
        </Stack>
      </AppModal>
    </div>
  );
}
