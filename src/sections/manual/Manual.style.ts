import { Stack, styled } from '@mui/material';

export const ManualList = styled('ul')(({ theme }) => ({
  display: 'flex',
  gap: 24,
  flexDirection: 'column',
}));

export const ListItemContent = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  gap: 16,
}));

export const ManualImage = styled('img')(({ theme }) => ({
  alignSelf: 'center',
}));
