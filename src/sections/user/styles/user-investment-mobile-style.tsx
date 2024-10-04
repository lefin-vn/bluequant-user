import { ChipInvestmentStatus } from '@/components/chip/AppChip';
import { IThemeCustom } from '@/sections/theme/theme';
import { Button, InputBase, Typography, styled } from '@mui/material';

export const TitleAmount = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
  textAlign: 'end',
}));

export const ChipStatus = styled(ChipInvestmentStatus)(({ theme }) => ({
  borderRadius: '6px',
  padding: '1px 12px',
}));

export const TitleTotal = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;

export const LabelAmount = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: 32,
  lineHeight: '38px',
  color: 'rgb(25, 118, 210)',
}));
export const BtnStop = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  backgroundColor: '#FEDBD6',
  color: '#D2311B',
  boxShadow: 'unset',
  flex: 1,
  padding: '8px 16px',
  height: 'unset',
}));
export const BtnEdit = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  padding: '3px 11px',
  flex: 1,
  height: 'unset',
}));
export const LabelNameBot = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  backgroundColor: '#F4F4F4',
  padding: '12px 16px',
  borderRadius: '9px',
}));
export const LabelMount = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: 14,
  lineHeight: '24px',
}));
export const LabelBalance = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 14,
  lineHeight: '24px',
}));
export const BtnModalCancel = styled(Button)(({ theme }) => ({
  color: 'rgba(34, 37, 45, 1)',
  border: '1px solid rgba(127, 133, 150, 0.3)',
  padding: '10px 16px',
  width: 100,
}));

export const BtnModalSave = styled(Button)(({ theme }) => ({
  color: '#fff',
  border: '1px solid rgba(127, 133, 150, 0.3)',
  padding: '10px 16px',
  width: 100,
  '& .enable': {},
}));

export const LabelModalInput = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  padding: '6px 13px',
  backgroundColor: 'rgba(244, 244, 244, 1)',
}));

export const CapitalModalInput = styled(InputBase)(({ theme }) => ({
  '& .MuiInputBase-input': {
    backgroundColor: '#fff',
    height: 33,
    color: '#000',
    fontWeight: 600,
    borderRadius: 0,
  },
}));
