import { Avatar, Box, Stack, SxProps, styled } from '@mui/material';

export const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: 150,
  height: 150,
  border: '2px solid #ffffff',
}));

export const MainUserContentTab = styled(Box)(({ theme }) => ({
  paddingTop: 16,
  paddingBottom: 100,
  background: '#F4F4F4',
  [theme.breakpoints.down('sm')]: {
    paddingBottom: 16,
  },
}));

export const UserSubTabContainer = styled(Stack)(({ theme }) => ({
  padding: '16px 24px',
  justifyContent: 'space-between',
  background: '#ffffff',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
  } as SxProps,
}));
