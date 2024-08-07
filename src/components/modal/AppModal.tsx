import { theme } from '@/sections/theme/theme';
import { SxProps } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';

export function AppModal({
  open,
  onClose,
  width,
  children,
  sx,
}: {
  open: boolean;
  onClose: any;
  width?: number;
  children: any;
  sx?: SxProps;
}) {
  const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    bgcolor: 'background.paper',
    border: '2px solid F4F4F4',
    boxShadow: 24,
    padding: '24px',
    borderRadius: '12px',
    [theme.breakpoints.down('sm')]: {
      maxWidth: 'calc(100vw - 32px)',
    },
    ...sx,
  } as SxProps;

  return (
    <Modal keepMounted={false} open={open} onClose={onClose}>
      <Box
        sx={{
          ...style,
          maxWidth: width || 500,
          maxHeight: '100vh',
        }}
      >
        {children}
      </Box>
    </Modal>
  );
}
