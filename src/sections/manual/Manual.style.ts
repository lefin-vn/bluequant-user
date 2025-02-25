import { Stack, styled, Typography } from '@mui/material';

export const ManualList = styled('ul')(({ theme }) => ({
  display: 'flex',
  gap: 8,
  flexDirection: 'column',
}));

export const ListItemContent = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  gap: 16,
}));

export const ManualImage = styled('img')(({ theme }) => ({
  alignSelf: 'center',
  maxWidth: '100%',
  height: 'auto',
  marginBottom: 12,
}));

export const TitleDocument = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontSize: 28,
}));

export const TitleSection = styled(Typography)(({ theme }) => ({
  ...(theme as any).typography.body,
  fontWeight: 600,
  fontSize: 18,
}));
