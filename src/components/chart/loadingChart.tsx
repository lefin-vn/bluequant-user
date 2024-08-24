import {
  Box,
  CircularProgress,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';

const MainBox = styled(Box)(({ theme }) => ({
  color: '#000',
  zIndex: 9,
  backgroundColor: 'rgba(0, 0, 0, 0.1)',
  WebkitTapHighlightColor: 'transparent',
  opacity: 1,
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: '100%',
  borderRadius: '12px',
  height: '100%',
}));
export const LoadingChart = ({ isLoading }: { isLoading: boolean }) => {
  const t = useTranslations('index');

  return (
    <MainBox
      sx={{
        display: isLoading ? 'block' : 'none',
      }}
    >
      <Stack
        justifyContent='center'
        alignItems='center'
        height='100%'
        spacing={2}
        sx={{
          zIndex: 9999,
        }}
      >
        <CircularProgress />
        <Typography variant='h6' component='div'>
          {t('please_wait_a_moment')}
        </Typography>
      </Stack>
    </MainBox>
  );
};
