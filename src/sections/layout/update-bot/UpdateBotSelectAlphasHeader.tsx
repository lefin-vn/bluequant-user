'use client';

import { AppCheckbox } from '@/components/input/Checkbox';
import {
  AlphaListMobileHeader,
  IAlphaListMobileHeader,
} from '@/sections/alpha-list/AlphaListMobileHeader';
import { IThemeCustom } from '@/sections/theme/theme';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box, Stack, Typography, styled } from '@mui/material';
import { ButtonAdd } from './UpdateBotEditAlphas';
import { UpdateBotState } from '@/redux/slices/bot-slice';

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

export function UpdateBotSelectAlphasHeader({
  onBack,
  handleUpdateState,
  ...props
}: {
  handleUpdateState: any;
  onBack: any;
} & IAlphaListMobileHeader) {
  return (
    <MainComponent>
      <Stack alignItems='center' justifyContent='space-between' spacing={2}>
        <Stack alignItems='center' spacing={2}>
          <ArrowBackIcon className='hv' onClick={onBack} />
          <TextSelectAlpha component='div'>Edit Bot</TextSelectAlpha>
        </Stack>
        <ButtonAdd
          onClick={() => handleUpdateState(UpdateBotState.ADD_MORE_ALPHA)}
          variant='outlined'
          size='small'
          className='custom'
        >
          + Add new alpha
        </ButtonAdd>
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
