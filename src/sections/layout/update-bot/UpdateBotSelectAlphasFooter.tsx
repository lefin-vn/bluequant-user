'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';

import { Button, Stack, styled } from '@mui/material';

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
}: {
  onReview: any;
  onCancel: any;
}) {
  return (
    <MainComponent>
      <AppContainer maxWidth='xl'>
        <ChildPaddingContainer>
          <Stack justifyContent='space-between'>
            <Button variant='outlined' onClick={onReview}>
              Review
            </Button>
            <Stack alignItems='center' spacing={2}>
              <Button variant='outlined' onClick={onCancel}>
                Cancel
              </Button>
              <Button variant='contained' color='error' onClick={onCancel}>
                Remove
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
