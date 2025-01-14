import { theme } from '@/sections/theme/theme';
import AdbIcon from '@mui/icons-material/Adb';
import {
  Alert,
  Box,
  CircularProgress,
  DialogContent,
  DialogTitle,
  Grid,
  Modal,
  Stack,
  styled,
  SxProps,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';
const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  bgcolor: 'background.paper',
  border: '2px solid F4F4F4',
  boxShadow: 24,
  padding: '20px 10px',
  borderRadius: '12px',
  [theme.breakpoints.down('sm')]: {
    maxWidth: 'calc(100vw - 32px)',
  },
} as SxProps;
export const AppDialog = ({
  open,
  onClose,
  title = '',
  isLoading = false,
  children,
  actions,
  error,
  width,
}: {
  open: boolean;
  onClose: any;
  title: any;
  isLoading: boolean;
  children?: any;
  actions?: ReactNode;
  error?: string;
  width?: string;
}) => {
  const t = useTranslations('index');
  const Title = styled(DialogTitle)(({ theme }) => ({
    [theme.breakpoints.down('sm')]: {
      padding: 5,
    },
  }));
  return (
    <Modal keepMounted={false} open={open} onClose={onClose}>
      <Box
        sx={{
          ...style,
          maxWidth: { xs: '100%', sm: width || 500 },
          maxHeight: { xs: '90%', sm: '100vh' },
          overflow: 'auto',
        }}
      >
        <Grid container spacing={2} justifyContent='center' alignItems='center'>
          <Grid item>
            <Title sx={{ paddingTop: 1 }}>
              <Typography variant='h5'>{title}</Typography>
            </Title>
          </Grid>
        </Grid>
        {isLoading ? (
          <Stack
            direction='row'
            justifyContent='center'
            alignItems='center'
            sx={{ height: 300, width: '100%' }}
          >
            <CircularProgress color='info' />
          </Stack>
        ) : (
          <DialogContent
            sx={{
              maxHeight: 'calc(100vh - 200px)',
              overflow: 'auto',
            }}
          >
            {children}
          </DialogContent>
        )}

        {error && (
          <Alert color='error' variant='filled' icon={<AdbIcon />}>
            {t(error as any)}
          </Alert>
        )}
        {!isLoading && actions && <>{actions}</>}
      </Box>
    </Modal>
  );
};
