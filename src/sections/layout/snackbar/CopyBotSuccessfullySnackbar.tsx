import { Alert, Snackbar } from '@mui/material';
import { useTranslations } from 'next-intl';

export const CopyBotSuccessfullySnackbar = ({ handleClose, open }) => {
  const t = useTranslations('index');
  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
    >
      <Alert severity='success' onClose={handleClose}>
        {t('copy_bot_successfully')}
      </Alert>
    </Snackbar>
  );
};
