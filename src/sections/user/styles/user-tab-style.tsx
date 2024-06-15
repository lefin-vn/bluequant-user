import { TabList } from '@mui/lab';
import { Stack, SxProps, Tab, styled } from '@mui/material';

export const SearchContainer = styled(Stack)(({ theme }) => ({
  marginLeft: 'auto',
  alignItems: 'center',
  border: 'none',
  width: '260px',
  [theme.breakpoints.down('sm')]: {
    marginLeft: 0,
    width: '100%',
    padding: '24px 16px 24px 16px',
  } as SxProps,
}));

export const TabsContainer = styled(Stack)(({ theme }) => ({
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingRight: '30px',
  paddingLeft: '9px',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    paddingRight: 0,
    paddingLeft: 0,
    height: '100%',
  } as SxProps,
}));

export const TabsList = styled(TabList)(({ theme }) => ({
  justifyContent: 'spaceBetween',
  alignItems: 'center',
  height: '100%',
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    '.MuiTabs-scroller': {
      height: 'fit-content',
      overflowX: 'scroll !important',
      '&::-webkit-scrollbar': {
        display: 'none',
      },
    },
  } as SxProps,
  '.MuiTabs-indicator': {
    height: '3px',
    borderRadius: '6px 6px 0px 0px',
  },
}));

export const TabElement = styled(Tab)(({ theme }) => ({
  color: '#272B30',
  padding: 0,
  textTransform: 'capitalize',
  fontSize: '16px',
  fontWeight: '500',
  height: '56px',
  '&:hover': {
    color: '#336AEA',
  },
  '&::after': {
    color: '#336AEA',
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    maxWidth: '25%',
    minWidth: 'none',
    fontSize: '14px',
    fontWeight: '400',
  } as SxProps,
}));
