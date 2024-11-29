import { IThemeCustom } from '@/sections/theme/theme';
import { Button, styled } from '@mui/material';

export const BtnStop = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  backgroundColor: '#FEDBD6',
  color: '#D2311B',
  boxShadow: 'unset',
  // flex: 1,
  padding: '6px 16px',
  height: 'unset',
  '&:hover': {
    backgroundColor: '#FEDBD6',
    color: '#D2311B',
    boxShadow: 'unset',
    opacity: '0.8',
  },
}));

export const BtnEdit = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  padding: '3px 11px',
  // flex: 1,
  height: 'unset',
}));

export const BtnRun = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  backgroundColor: '#0F8A6F',
  color: '#ffffff',
  boxShadow: 'unset',
  flex: 1,
  padding: '6px 16px',
  height: 'unset',
  '&:hover': {
    backgroundColor: '#0F8A6F',
    color: '#ffffff',
    boxShadow: 'unset',
    opacity: '0.8',
  },
}));
