'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';

import { Alert, Button, Stack, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
  [`${theme.breakpoints.down('sm')}`]: {
    height: 'auto',
    paddingTop: 16,
    paddingBottom: 16,
  },
}));

export function UpdateBotSetCompositionFooter({
  onCancel,
  onConfirm,
  isOverComposition,
  recalculatePercentages,
  onCalculateEqual,
  algorithm,
}: {
  onCancel: any;
  onConfirm: () => void;
  recalculatePercentages: () => void;
  isOverComposition?: boolean;
  onCalculateEqual?: () => void;
  algorithm?: number;
}) {
  const t = useTranslations('index');
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack
            justifyContent={'space-between'}
            flexDirection={{
              xs: 'column',
              sm: 'row',
            }}
            gap={1}
          >
            {!algorithm && (
              <Stack
                gap={2}
                width={'100%'}
                justifyContent={{ xs: 'space-between', sm: 'start' }}
              >
                <Button
                  variant='contained'
                  className='custom'
                  onClick={onCalculateEqual}
                  sx={{ flex: '0 1 150px' }}
                >
                  {t('equal_weight')}
                </Button>
                <Button
                  variant='contained'
                  color='secondary'
                  onClick={recalculatePercentages}
                  sx={{ flex: '0 1 150px' }}
                >
                  {t('priority')}
                </Button>
              </Stack>
            )}
            {isOverComposition && (
              <Stack width={'100%'} justifyContent={'end'}>
                <Alert
                  variant='filled'
                  severity='error'
                  sx={{
                    padding: '0 20px',
                    width: {
                      xs: '100%',
                      sm: 'fit-content',
                    },
                  }}
                >
                  {t('total_composition_over_val', { value: '100%' })}
                </Alert>
              </Stack>
            )}
            <Stack
              gap={2}
              width={'100%'}
              justifyContent={{ xs: 'space-between', sm: 'end' }}
            >
              <Button
                variant='outlined'
                color='primary'
                sx={{ flex: '0 1 150px' }}
                onClick={onCancel}
              >
                {t('back')}
              </Button>
              <Button
                className='custom'
                variant='contained'
                sx={{
                  flex: '0 1 150px',
                }}
                onClick={onConfirm}
              >
                {`${t('run_backtest')}`}
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
