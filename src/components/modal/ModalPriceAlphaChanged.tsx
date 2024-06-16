import { AppModal } from '@/components/modal/AppModal';
import { useVisible } from '@/hooks/UseVisible';
import { Checkbox, FormControlLabel, Stack, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import * as React from 'react';

const Images1 = styled('img')(({ theme }) => ({}));
const BoxExample = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: '8px',
  border: '1px solid #F4F4F4',
  background: '#F4F4F4',
  padding: '16px',
  marginTop: '16px',
}));
const BoxProportion = styled('div')(({ theme }) => ({
  width: '100%',
  borderRadius: 8,
  border: '1px solid #EFEFEF',
  background: 'white',
  padding: '16px',
  marginTop: 12,
}));
const LabelProportion = styled('div')(({ theme }) => ({
  fontSize: 14,
  textAlign: 'right',
}));
const LabelAsset1 = styled('div')(({ theme }) => ({
  fontSize: 14,
}));
const Label12 = styled('div')(({ theme }) => ({
  fontSize: 14,
}));
const ButtonBack = styled(Button)(({ theme }) => ({
  width: '100%',
  height: 40,
  marginTop: 24,
  border: '1px solid rgba(127, 133, 150, 0.3)',
  color: '#22252D',
}));
const ButtonComfirm = styled(Button)(({ theme }) => ({
  width: '100%',
  height: 40,
  marginTop: 24,
  marginLeft: 16,
  background: '#E7E7E1',
}));
export function ModalPriceAlphaChanged() {
  const t = useTranslations('index');
  const {
    open: visibleModalPriceAlphaChanged,
    handleOpen: openModalPriceAlphaChanged,
    handleClose: closeModalPriceAlphaChanged,
  } = useVisible();
  return (
    <div>
      <Button onClick={openModalPriceAlphaChanged}>Open Price</Button>
      <AppModal
        open={visibleModalPriceAlphaChanged}
        width={395}
        onClose={closeModalPriceAlphaChanged}
      >
        <Stack
          direction={'column'}
          justifyContent={'center'}
          spacing={1}
          alignItems={'center'}
        >
          <Images1
            src='images/background/login-back-ground6.png'
            alt=''
          ></Images1>
          <Typography
            id='title'
            variant='h5'
            component='h1'
            style={{ fontSize: 24 }}
          >
            {t('title_price_alpha')}
          </Typography>
          <Stack
            direction={'column'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            {' '}
            <Typography style={{ fontSize: '14px' }}>
              {t('label_your_alpha')}
            </Typography>
            <Typography style={{ fontSize: '14px' }}>
              {t('label_successfully')}
            </Typography>
          </Stack>
        </Stack>
        <BoxExample>
          <FormControlLabel
            style={{ width: '100%', height: '20px' }}
            control={<Checkbox defaultChecked />}
            label={
              <span style={{ fontWeight: 'bold', fontSize: '14px' }}>
                {t('label_example')}
              </span>
            }
          ></FormControlLabel>
        </BoxExample>
        <BoxProportion>
          <LabelProportion> {t('label_proportion')}</LabelProportion>
          <Stack justifyContent='space-between' style={{ marginTop: 12 }}>
            <LabelAsset1> {t('label_asset')}</LabelAsset1>{' '}
            <Label12> {t('label_12')}</Label12>
          </Stack>
          <Stack justifyContent='space-between' style={{ marginTop: 12 }}>
            <LabelAsset1> {t('label_asset')}</LabelAsset1>{' '}
            <Label12> {t('label_12')}</Label12>
          </Stack>
          <Stack justifyContent='space-between' style={{ marginTop: 12 }}>
            <LabelAsset1> {t('label_asset')}</LabelAsset1>{' '}
            <Label12> {t('label_12')}</Label12>
          </Stack>
          <Stack justifyContent='space-between' style={{ marginTop: 12 }}>
            <LabelAsset1> {t('label_asset')}</LabelAsset1>{' '}
            <Label12> {t('label_12')}</Label12>
          </Stack>
          <Stack justifyContent='space-between' style={{ marginTop: 12 }}>
            <LabelAsset1> {t('label_asset')}</LabelAsset1>{' '}
            <Label12> {t('label_12')}</Label12>
          </Stack>
        </BoxProportion>
        <Stack
          justifyContent='center'
          alignItems='center'
          spacing={2}
          style={{ marginTop: 24 }}
        >
          <ButtonBack onClick={closeModalPriceAlphaChanged}>
            {' '}
            {t('btn_back_alpha')}
          </ButtonBack>
          <ButtonComfirm
            className='custom'
            variant='contained'
            onClick={openModalPriceAlphaChanged}
          >
            {t('btn_confirm')}
          </ButtonComfirm>
        </Stack>
      </AppModal>
    </div>
  );
}
