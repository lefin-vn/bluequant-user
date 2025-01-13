import {
  Box,
  Button,
  CircularProgress,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { AppModal } from './AppModal';

export const ConfirmModal = ({
  visible,
  onConfirm,
  onClose,
  title,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  title: string;
  children: React.ReactNode;
}) => {
  const [loading, setLoading] = useState(false);
  const t = useTranslations('index');
  const handleConfirm = async () => {
    try {
      setLoading(true);
      await onConfirm();
      onClose();
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      toast.error(error?.data?.message);
    }
  };
  return (
    <AppModal onClose={onClose} open={visible}>
      {loading ? (
        <Box
          sx={{
            flexDirection: 'column',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: { xs: 100, sm: 350 },
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <DialogTitle textAlign={'center'} sx={{ padding: 0 }} mb={2.5}>
            <Typography variant='h5'>{title}</Typography>
          </DialogTitle>
          <Box className='main-modal-content'>{children}</Box>
          <Stack justifyContent='center' mt={3}>
            <Button onClick={() => onClose()} sx={{ minWidth: '120px' }}>
              {t('cancel')}
            </Button>

            <Button
              onClick={handleConfirm}
              variant='contained'
              className='custom'
              sx={{ marginLeft: '18px', minWidth: '120px' }}
            >
              {t('confirm')}
            </Button>
          </Stack>
        </>
      )}
    </AppModal>
  );
};
