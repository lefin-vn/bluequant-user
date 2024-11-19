'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';

import { Button, Stack, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
}));

export function UpdateBotSelectAlphasFooter({
  onReview,
  onCancel,
  onConfirm,
  onDelete,
}: {
  onReview: any;
  onCancel: any;
  onConfirm: () => void;
  onDelete: any;
}) {
  const t = useTranslations('index');
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack justifyContent='space-between' gap={2}>
            <Stack alignItems='center' spacing={{ xs: 0.5, sm: 2 }}>
              <Button variant='outlined' onClick={onCancel}>
                {t('cancel')}
              </Button>
              {/* <Button variant='contained' color='error' onClick={onDelete}>
                {t('delete_val', { value: '' })}
              </Button> */}
            </Stack>
            <Stack spacing={{ xs: 0.5, sm: 2 }} alignItems='center'>
              <Button variant='outlined' className='custom' onClick={onReview}>
                {`${t('review_val', { value: '' })}`}
              </Button>
              <Button
                variant='contained'
                className='custom'
                onClick={onConfirm}
              >
                {t('save_and_next')}
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
