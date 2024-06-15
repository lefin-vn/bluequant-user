import { theme } from '@/sections/theme/theme';
import { SxProps } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';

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
} as SxProps;

export function AppModal({
  open,
  onClose,
  width,
  children,
}: {
  open: boolean;
  onClose: any;
  width?: number;
  children: any;
}) {
  return (
    <Modal keepMounted={false} open={open} onClose={onClose}>
      <Box
        sx={{
          ...style,
          maxWidth: width || 500,
          maxHeight: '100vh',
          overflow: 'auto',
        }}
      >
        {children}
      </Box>
    </Modal>
  );
}
