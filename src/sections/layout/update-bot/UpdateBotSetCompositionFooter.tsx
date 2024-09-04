'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';

import { Alert, Button, Stack, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
}));

export function UpdateBotSetCompositionFooter({
  onRunBacktest,
  onCancel,
  onConfirm,
  isOverComposition,
  recalculatePercentages,
  disabledConfirm,
  onCalculateEqual,
}: {
  onRunBacktest: any;
  onCancel: any;
  onConfirm: () => void;
  recalculatePercentages: () => void;
  isOverComposition?: boolean;
  disabledConfirm?: boolean;
  onCalculateEqual?: () => void;
}) {
  const t = useTranslations('index');
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack justifyContent='space-between'>
            <Stack alignItems='center' spacing={2}>
              <Button variant='outlined' onClick={onCancel}>
                {t('cancel')}
              </Button>
              <Button
                variant='outlined'
                className='custom'
                onClick={onRunBacktest}
              >
                {t('run_backtest')}
              </Button>
            </Stack>
            <Stack spacing={2} alignItems='center'>
              <Button
                variant='contained'
                className='custom'
                onClick={onCalculateEqual}
              >
                {t('equal_weight')}
              </Button>
              <Button
                variant='contained'
                color='secondary'
                onClick={recalculatePercentages}
              >
                {t('priority')}
              </Button>
              {isOverComposition && (
                <Alert
                  variant='filled'
                  severity='error'
                  sx={{ mt: 2, padding: '0 20px' }}
                >
                  {t('total_composition_over_val', { value: '100%' })}
                </Alert>
              )}
              <Button
                disabled={disabledConfirm}
                variant='outlined'
                onClick={onConfirm}
                className='custom'
              >
                {t('confirm')}
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
