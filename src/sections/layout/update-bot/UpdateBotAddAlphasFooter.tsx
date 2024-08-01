'use client';

import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { UpdateBotState } from '@/redux/slices/bot-slice';

import { Button, Stack, styled } from '@mui/material';

const MainComponent = styled(Stack)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  height: 60,
  backgroundColor: '#FFFFFF',
  width: '100%',
  alignItems: 'center',
}));

export function UpdateBotAddAlphasFooter({
  onReview,
  handleUpdateState,
  handleSaveChange,
}: {
  onReview: any;
  handleUpdateState: any;
  handleSaveChange: () => void;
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
              <Button
                variant='outlined'
                onClick={() =>
                  handleUpdateState(UpdateBotState.UPDATE_LIST_ALPHAS)
                }
              >
                Cancel
              </Button>
              <Button
                className='custom'
                variant='contained'
                onClick={() => {
                  handleSaveChange();
                  handleUpdateState(UpdateBotState.UPDATE_LIST_ALPHAS);
                }}
              >
                Save change
              </Button>
            </Stack>
          </Stack>
        </ChildPaddingContainer>
      </AppContainer>
    </MainComponent>
  );
}
