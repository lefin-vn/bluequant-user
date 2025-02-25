import { Typography, styled } from '@mui/material';

export const TitleDocumentPage = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginTop: 60,
  ...(theme as any).typography.h3,
  color: (theme as any).palette.primary.main,
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    textAlign: 'center',
    marginTop: 80,
  },
}));
