import { ChipInvestmentStatus } from '@/components/chip/AppChip';
import { IThemeCustom } from '@/sections/theme/theme';
import {
  Button,
  InputBase,
  TableCell,
  Typography,
  styled,
} from '@mui/material';

export const TitleTableCell = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
}));

export const TitleAmount = styled(TableCell)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  fontWeight: '600 !important',
}));

export const ChipStatus = styled(ChipInvestmentStatus)(() => ({
  borderRadius: '6px ',
  // padding: '1px 0px ',
  padding: '6px',
  fontSize: '14px',
}));

export const LabelNameBot = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Semi,
  backgroundColor: '#F4F4F4',
  padding: '12px 16px',
  borderRadius: '9px',
}));
export const LabelMount = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: 14,
  lineHeight: '24px',
}));
export const LabelBalance = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: 14,
  lineHeight: '24px',
}));
export const BtnModalCancel = styled(Button)(() => ({
  width: 100,
}));

export const BtnModalSave = styled(Button)(() => ({
  width: 100,
}));
export const LabelModalInput = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  padding: '6px 13px',
  backgroundColor: 'rgba(244, 244, 244, 1)',
}));

export const CapitalModalInput = styled(InputBase)(() => ({
  '& .MuiInputBase-input': {
    backgroundColor: '#fff',
    height: 33,
    color: '#000',
    fontWeight: 600,
    borderRadius: 0,
  },
}));
