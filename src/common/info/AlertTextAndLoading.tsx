import { Alert, AlertProps, CircularProgress } from '@mui/material';

export const AlertTextAndLoading = ({
  alertProps,
  text,
}: {
  alertProps?: AlertProps;
  text: string;
}) => {
  return (
    <Alert
      severity='info'
      icon={
        <CircularProgress
          sx={{
            width: '30px !important',
            height: '30px !important',
            marginRight: '10px',
          }}
        />
      }
      sx={{
        display: 'flex',
        alignItems: 'center',
      }}
      {...alertProps}
    >
      {text}
    </Alert>
  );
};
