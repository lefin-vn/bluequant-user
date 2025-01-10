import { Alert, Snackbar, SnackbarProps } from '@mui/material';
import { NestedKeyOf, useTranslations } from 'next-intl';

export const SnackbarSuccess = ({
  handleClose,
  open,
  title,
  props,
}: {
  handleClose: () => void;
  open: boolean;
  title: NestedKeyOf<IntlMessages['index']>;
  props?: SnackbarProps;
}) => {
  const t = useTranslations('index');
  return (
    <Snackbar
      anchorOrigin={
        props?.anchorOrigin || { vertical: 'bottom', horizontal: 'center' }
      }
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
      {...props}
    >
      <Alert severity='success' onClose={handleClose}>
        {t(title)}
      </Alert>
    </Snackbar>
  );
};
