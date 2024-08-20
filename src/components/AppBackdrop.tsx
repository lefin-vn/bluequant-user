import { Backdrop, CircularProgress, Stack } from '@mui/material';

export const AppBackdrop = ({ isLoading }: { isLoading: boolean }) => {
  return (
    <Backdrop
      sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={isLoading}
    >
      <Stack justifyContent='center' alignItems='center' height='100vh'>
        <CircularProgress />
      </Stack>
    </Backdrop>
  );
};
