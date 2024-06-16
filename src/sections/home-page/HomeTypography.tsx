'use client';

import { IThemeCustom } from '@/sections/theme/theme';
import { Typography, styled } from '@mui/material';

export const HomePageTitle = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.h4,
  marginBottom: 4,
})) as typeof Typography;

export const HomepageDescription = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;

export const TypographyBody = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body,
  color: (theme as IThemeCustom).palette.body,
})) as typeof Typography;

export const TypographySub = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.sub,
  color: (theme as IThemeCustom).palette.neutral[400],
})) as typeof Typography;
