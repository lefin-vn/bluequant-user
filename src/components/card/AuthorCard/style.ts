import {
  Avatar,
  Box,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  styled,
} from '@mui/material';
import { CardWhiteShadow } from '../Card';

export const StyleAuthorCard = styled(CardWhiteShadow)(({ theme }) => ({
  padding: '0 0 16px',
  boxShadow: '0px 6px 30px 0px #7676761A',
  borderRadius: 8,
  overflow: 'hidden',
}));

export const StyleCard = styled(Box)(({ theme }) => ({}));

export const StyleCardHeader = styled(CardHeader)(({ theme }) => ({
  padding: 0,
  display: 'block',

  '.MuiCardHeader-avatar': {
    margin: 0,
  },
}));

export const StyleCardAvatar = styled(Avatar)(({ theme }) => ({
  margin: '-45px auto 0',
  border: '2px solid #ffffff',
}));

export const StyleCardContent = styled(CardContent)(({ theme }) => ({
  padding: '0 15px 16px',
}));

export const StyleCardAuthorName = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  // paddingBottom: 16,
  h5: {
    fontSize: 24,
    fontWeight: 600,
    lineHeight: '36px',
    letterSpacing: '-0.02em',
    margin: 0,
  },

  p: {
    fontSize: 14,
    fontWeight: 400,
    lineHeight: '21px',
    letterSpacing: '-0.01em',
    textAlign: 'center',
    margin: 0,
  },
}));

export const StyleBoxStatistic = styled(Grid)(() => ({
  fontSize: 10,
  fontWeight: 400,
  lineHeight: '12px',
  letterSpacing: '-0.01em',
  color: '#6F767E',

  p: {
    fontSize: 16,
    fontWeight: 500,
    lineHeight: '24px',
    letterSpacing: '0em',
    margin: 0,
  },

  '.token': {
    color: '#22252D',
  },

  '.percent': {
    color: '#0F8A6F',
  },
}));

export const StyleCardActions = styled(CardActions)(({ theme }) => ({
  padding: '24px 16px 0',
  display: 'flex',
  justifyContent: 'center',
}));
