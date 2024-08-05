import { Alert, Snackbar } from '@mui/material';

export const RemoveFavoriteSuccessSnackbar = ({ handleClose, open }) => {
  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
    >
      <Alert severity='success' onClose={handleClose}>
        Remove favorites successfully
      </Alert>
    </Snackbar>
  );
};
