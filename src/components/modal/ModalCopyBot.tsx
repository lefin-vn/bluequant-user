import { AppModal } from '@/components/modal/AppModal';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
  Checkbox,
  FormControlLabel,
  InputBase,
  MenuItem,
  Select,
  Stack,
  styled,
} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import { AppSvgIcon } from '../icon/SvgIcon';
import { IconArrowRightSvg } from '../svgs/IconArrowRight';

import { NavigationLink } from '../NavigationLink';
const LabelRental = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 26,
}));
const LabelApi = styled('div')(({ theme }) => ({
  marginTop: 12,
  fontSize: 14,
}));
const LabelAmount = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));
const LabelBalance = styled('div')(({ theme }) => ({
  fontSize: 14,
  marginTop: 24,
}));
const Box1 = styled('div')(({ theme }) => ({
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
const BoxFour = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: 9,
  border: '1px solid #2A85FF',
  background: 'rgba(51, 106, 234, 0.1)',
  marginTop: 14,
  padding: '10px 12px ',
}));
const LabelThere = styled('div')(({ theme }) => ({
  fontSize: 14,
  // width: '100%',
}));
const LabelCreate = styled('div')(({ theme }) => ({
  fontSize: 14,
  // width: '100%',
  color: 'rgba(51, 106, 234, 1)',
}));
const ButtonBack = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
}));

const ButtonBack1 = styled(Button)(({ theme }) => ({
  width: 150,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonConfirm1 = styled(Button)(({ theme }) => ({
  width: 150,
  color: '#FFFFFF',
  background: '#7F8596 !important',
}));

export function ModalCopyBot({
  totalAlpha = 0,
  open,
  handleClose,
}: {
  totalAlpha: number;
  open: boolean;
  handleClose: () => void;
}) {
  const t = useTranslations('index');
  return (
    <AppModal open={open} onClose={handleClose}>
      <Typography
        id='title'
        variant='h5'
        component='h1'
        style={{ textAlign: 'center' }}
      >
        <b> {t('copy_bot')}</b>
      </Typography>
      <LabelRental>
        <b>{t('rental_period')}</b>
      </LabelRental>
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
          <b>Select Rental period</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
          <b>1 month</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topAum}>
          <b>3 months</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topPrice}>
          <b>6 months</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
          <b>1 year</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>
          <b>Until you press stop</b>
        </MenuItem>
      </Select>
      <LabelApi>
        <b>{t('api_name')} </b>
      </LabelApi>
      <Select
        MenuProps={{
          className: 'over-header app-select',
        }}
        sx={{
          marginTop: '6px',
        }}
        defaultValue={GetAlphaPStatisticsSort.all}
        // disabled={!totalAlpha}
      >
        <MenuItem value={GetAlphaPStatisticsSort.all}>
          <b>Select API</b>
        </MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topReturns}>BBBB</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topAum}>CCCC</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topPrice}>DDD</MenuItem>
        <MenuItem value={GetAlphaPStatisticsSort.topGeneratedFee}>E</MenuItem>
      </Select>
      <Stack justifyContent='space-between'>
        <LabelAmount>
          <b>{t('amount')}</b>
        </LabelAmount>
        <LabelBalance>Balance: 1,000 USDT</LabelBalance>
      </Stack>
      <Box1>
        <Stack>
          <LabelUsdt>USDT</LabelUsdt>
          <PlaceholderUsdt></PlaceholderUsdt>
        </Stack>
      </Box1>
      <BoxFour>
        <Stack alignItems='center' justifyContent='space-between'>
          <LabelThere style={{ fontWeight: 'bold', textAlign: 'center' }}>
            {t('there_is_no_api_available')}
          </LabelThere>
          <Stack spacing={1} alignItems='center'>
            <LabelCreate>
              <b>{t('create_new')}</b>
            </LabelCreate>
            <AppSvgIcon width={24} height={24} icon={<IconArrowRightSvg />} />
          </Stack>
        </Stack>
      </BoxFour>
      <div style={{ marginTop: 48 }}>
        <b>{t('performance_fee_val', { value: 20 })}</b>
        <div>({t('only_if_positive_returns')})</div>
        <div style={{ marginTop: 12 }}>{t('in_which')}</div>
        <Stack alignItems={'center'}>
          <FiberManualRecordIcon
            style={{ height: '6px', color: '#E45F35' }}
          ></FiberManualRecordIcon>
          <Stack spacing={1.3}>
            <div style={{ color: '#E45F35' }}> 2%</div>
            <div>{t('for_the_bot_owner')}</div>
          </Stack>
        </Stack>
        <Stack alignItems={'center'}>
          <FiberManualRecordIcon
            style={{ height: '6px', color: '#E45F35' }}
          ></FiberManualRecordIcon>
          <Stack spacing={0.5}>
            <div style={{ color: '#E45F35' }}> 16%</div>
            <div>{t('for_the_alpha_owner')}</div>
          </Stack>
        </Stack>
        <Stack alignItems={'center'}>
          <FiberManualRecordIcon
            style={{ height: '6px', color: '#E45F35' }}
          ></FiberManualRecordIcon>
          <Stack spacing={1.3}>
            <div style={{ color: '#E45F35' }}> 2%</div>
            <div>{t('for_bluequant_platform')}</div>
          </Stack>
        </Stack>
      </div>
      <FormControlLabel
        style={{
          marginTop: 24,
        }}
        control={<Checkbox defaultChecked />}
        label={
          <span>
            <span style={{ fontWeight: 'bold' }}>{t('i_agree_with')}</span>
            <NavigationLink
              href={`/term-policy`}
              target='_blank'
              style={{
                textDecoration: 'none',
              }}
            >
              <span style={{ fontWeight: 'bold', color: '#336AEA' }}>
                {t('term_&_policy')}
              </span>
            </NavigationLink>
          </span>
        }
      ></FormControlLabel>
      <Stack
        justifyContent='center'
        alignItems='center'
        spacing={2}
        style={{ marginTop: 24 }}
      >
        <ButtonBack onClick={handleClose}>{t('back')}</ButtonBack>
        <ButtonConfirm
          className='custom'
          variant='contained'
          onClick={handleClose}
        >
          {t('confirm_&_copy')}
        </ButtonConfirm>
      </Stack>
    </AppModal>
  );
}
