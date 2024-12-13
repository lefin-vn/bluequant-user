import { IThemeCustom } from '@/sections/theme/theme';
import { Box, Typography, styled } from '@mui/material';
import { CardWhiteShadow } from '../Card';
import { NavigationLink } from '@/components/NavigationLink';

export const StyleAlphaCard = styled(CardWhiteShadow)(({ theme }) => ({
  background: '#ffffff',
  borderRadius: 12,
  boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
  height: '100%',
})) as typeof Box;

export const AlphaNameText = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  maxWidth: 125,
})) as typeof Typography;

export const CreatorNameText = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

export const AlphaValueText = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Semi,
  letterSpacing: '-0.5px',
  color: (theme as IThemeCustom).palette.body,
  '&.green': {
    color: (theme as IThemeCustom).palette.green,
  },
  '&.red': {
    color: (theme as IThemeCustom).palette.error.main,
  },
})) as typeof Typography;

export const AlphaValueDesText = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: 10,
  color: (theme as IThemeCustom).palette.neutral[400],
  display: 'block',
})) as typeof Typography;

export const MainNavigation = styled(NavigationLink)(({ theme }) => ({
  textDecoration: 'none',
  display: 'block',
  '&:hover': {
    opacity: '1 !important',
  },
  height: '100%',
})) as typeof NavigationLink;
