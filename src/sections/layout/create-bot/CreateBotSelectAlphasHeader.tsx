'use client';

import { AppCheckbox } from '@/components/input/Checkbox';
import {
  AlphaListMobileHeader,
  IAlphaListMobileHeader,
} from '@/sections/alpha-list/AlphaListMobileHeader';
import { IThemeCustom } from '@/sections/theme/theme';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box, Stack, Typography, styled } from '@mui/material';

const MainComponent = styled(Box)(({ theme }) => ({
  position: 'fixed',
  background: 'white',
  top: 0,
  padding: 16,
  width: '100vw',
}));

const TextSelectAlpha = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Medium,
})) as typeof Typography;

export function CreateBotSelectAlphasHeader({
  onBack,
  ...props
}: {
  onBack: any;
} & IAlphaListMobileHeader) {
  return (
    <MainComponent>
      <Stack alignItems='center' spacing={2}>
        <ArrowBackIcon className='hv' onClick={onBack} />
        <TextSelectAlpha component='div'>Select alphas</TextSelectAlpha>
      </Stack>
      <AlphaListMobileHeader isFormBotProcess {...props} />
      <Box mt={2}>
        <AppCheckbox partChecked />
        <Typography
          variant={'body' as any}
          color={'body' as any}
          component='span'
        >
          total 46 alphas
        </Typography>
      </Box>
    </MainComponent>
  );
}
