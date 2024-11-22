'use client';

import { AppCheckbox } from '@/components/input/Checkbox';
import {
  AlphaListMobileHeader,
  IAlphaListMobileHeader,
} from '@/sections/alpha-list/AlphaListMobileHeader';
import { IThemeCustom } from '@/sections/theme/theme';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box, Stack, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const MainComponent = styled(Box)(({ theme }) => ({
  position: 'fixed',
  background: 'white',
  top: 80,
  padding: 16,
  width: '100vw',
  [(theme as IThemeCustom).breakpoints.down('sm')]: { top: 0, zIndex: 11 },
}));

const TextSelectAlpha = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Medium,
})) as typeof Typography;

export function UpdateBotSelectAlphasHeader({
  onBack,
  handleUpdateState,
  handleSelectAll,
  isChecked = false,
  ...props
}: {
  handleUpdateState: any;
  onBack: any;
} & IAlphaListMobileHeader) {
  const t = useTranslations('index');

  const handleCheck = (value) => {
    handleSelectAll && handleSelectAll(value);
  };

  return (
    <MainComponent>
      <Stack alignItems='center' justifyContent='space-between' spacing={2}>
        <Stack alignItems='center' spacing={2}>
          <ArrowBackIcon className='hv' onClick={onBack} />
          <TextSelectAlpha component='div'>{t('edit_bot')}</TextSelectAlpha>
        </Stack>
      </Stack>
      <AlphaListMobileHeader isFormBotProcess {...props} />
      <Box mt={2}>
        <AppCheckbox isChecked={isChecked} onChange={handleCheck} />
        <Typography
          variant={'body' as any}
          color={'body' as any}
          component='span'
        >
          {t('total_alphas_val', { value: props.totalAlpha })}
        </Typography>
      </Box>
    </MainComponent>
  );
}
