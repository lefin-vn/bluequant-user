import { CardWhiteShadow } from '@/components/Card';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import {
  setSnackBarMessage,
  SnackBarMessage,
} from '@/redux/slices/layout-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import {
  Avatar,
  Box,
  Button,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Grid,
  styled,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { ModalVerifyLogin } from '../modal/ModalVerifyLogin';
import { getWalletSlice } from '@/redux/slices/wallet-slice';

const StyleAuthorCard = styled(CardWhiteShadow)(({ theme }) => ({
  padding: '0 0 16px',
  boxShadow: '0px 6px 30px 0px #7676761A',
  borderRadius: 8,
  overflow: 'hidden',
}));

const StyleCard = styled(Box)(({ theme }) => ({}));

const StyleCardHeader = styled(CardHeader)(({ theme }) => ({
  padding: 0,
  display: 'block',

  '.MuiCardHeader-avatar': {
    margin: 0,
  },
}));

const StyleCardAvatar = styled(Avatar)(({ theme }) => ({
  margin: '-45px auto 0',
  border: '2px solid #ffffff',
}));

const StyleCardContent = styled(CardContent)(({ theme }) => ({
  padding: '0 15px 16px',
}));

const StyleBoxContentHeader = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  paddingBottom: 16,
  marginBottom: 16,
  borderBottom: '1px solid #EFEFEF',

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

const StyleBoxContent = styled(Grid)(() => ({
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

const StyleCardActions = styled(CardActions)(({ theme }) => ({
  padding: '24px 16px 0',
  display: 'flex',
  justifyContent: 'center',
}));

export const AuthorCard = ({
  author,
}: {
  author: {
    name: string;
    favorite: string;
    aum: number;
    rSinceDOB: number;
  };
}) => {
  const { isVerified, handleClose, checkVerifyLogin } = useVerifyLogin();
  const { wallet } = useAppSelector(getWalletSlice);
  const t = useTranslations('index');
  const dispatch = useAppDispatch();

  return (
    <StyleAuthorCard>
      <StyleCard>
        <CardMedia
          component='img'
          src='/images/cover-image-default.png'
          height='70'
        />
        <StyleCardHeader
          avatar={
            <StyleCardAvatar
              src='/images/avatar_default.png'
              sx={{ width: 90, height: 90 }}
            />
          }
        />
        <StyleCardContent>
          <StyleBoxContentHeader>
            <Typography variant={'h5' as any}>{author.name}</Typography>
            <Typography variant={'body2' as any}>
              {t('favorites_val', { value: author.favorite })}
            </Typography>
          </StyleBoxContentHeader>
          <StyleBoxContent container spacing='16px'>
            <Grid item xs={6} sx={{ textAlign: 'center' }}>
              <p className='token'>{`${author.aum} USDT`}</p>
              {t('AUM')}
            </Grid>
            <Grid item xs={6} sx={{ textAlign: 'center' }}>
              <p className='percent'>{`+${author.rSinceDOB}%`}</p>
              {t('return_since_dob')}
            </Grid>
          </StyleBoxContent>
        </StyleCardContent>
        <StyleCardActions>
          <Button
            className='custom'
            variant='contained'
            onClick={() => {
              if (!wallet) {
                checkVerifyLogin();
              } else {
                dispatch(
                  setSnackBarMessage({
                    visible: true,
                    snackbarMessage: SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                  })
                );
              }
            }}
          >
            {t('add_to_favorite')}
          </Button>
        </StyleCardActions>
        <ModalVerifyLogin isModalOpen={isVerified} handleClose={handleClose} />
      </StyleCard>
    </StyleAuthorCard>
  );
};
