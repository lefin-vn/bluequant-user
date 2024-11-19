'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/alpha.enum';

import {
  Alert,
  Button,
  Hidden,
  MenuItem,
  Select,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
  [`${theme.breakpoints.down('sm')}`]: {
    height: 130,
  } as SxProps,
}));

const LabelSaveTo = styled(Typography)(({ theme }) => ({
  color: '#6F767E',
  fontSize: 16,
  marginRight: 16,
  textWrap: 'nowrap',
}));

const SelectTemporary = styled(Select)(({ theme }) => ({
  width: 222,
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
  } as SxProps,
}));

const StackSelectTemporary = styled(Stack)(({ theme }) => ({
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
    marginBottom: 6,
  } as SxProps,
}));

const StackBtnGroup = styled(Stack)(({ theme }) => ({
  [`${theme.breakpoints.down('sm')}`]: {
    width: '100%',
    '& button': {
      width: '100%',
    },
  } as SxProps,
}));

export function CreateBotSelectAlphasFooter({
  onReview,
  onSave,
  onCancel,
  disabledNext = false,
}: {
  onReview: any;
  onSave: any;
  onCancel: any;
  disabledNext?: boolean;
}) {
  const t = useTranslations('index');
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer width={'100%'}>
          <Stack
            justifyContent='space-between'
            flexDirection={{ xs: 'column', sm: 'row' }}
          >
            <Hidden smDown>
              <Button variant='outlined' onClick={onCancel}>
                {t('cancel')}
              </Button>
            </Hidden>
            <Stack
              alignItems='center'
              gap={1}
              flexDirection={{ xs: 'column', sm: 'row' }}
            >
              {/* <StackSelectTemporary alignItems='center'>
                <LabelSaveTo>Save to</LabelSaveTo>
                <SelectTemporary defaultValue={GetAlphaPStatisticsSort.all}>
                  <MenuItem value={GetAlphaPStatisticsSort.all}>
                    Temporary bot #1
                  </MenuItem>
                  <MenuItem value={GetAlphaPStatisticsSort.topReturns}>
                    Temporary bot #2
                  </MenuItem>
                  <MenuItem value={GetAlphaPStatisticsSort.topAum}>
                    Temporary bot #3
                  </MenuItem>
                </SelectTemporary>
              </StackSelectTemporary> */}
              <Alert
                // variant='filled'
                severity='info'
                sx={{
                  // height: 40,
                  padding: {
                    xs: '0 4px',
                    sm: '0 20px',
                  },
                  borderRadius: 2,
                  width: {
                    xs: '100%',
                  },
                }}
              >
                {t('save_to_the_bot_as_temporary')}
              </Alert>
              <StackBtnGroup alignItems='center' gap={1}>
                <Hidden smUp>
                  <Button variant='outlined' onClick={onCancel}>
                    {t('cancel')}
                  </Button>
                </Hidden>
                <Button variant='outlined' onClick={onReview}>
                  {t('review_val', { value: '' })}
                </Button>
                <Button
                  className='custom'
                  variant='contained'
                  onClick={onSave}
                  disabled={disabledNext}
                  sx={{
                    width: 'max-content',
                  }}
                >
                  {t('save_and_next')}
                </Button>
              </StackBtnGroup>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
