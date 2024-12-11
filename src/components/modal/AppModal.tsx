import { theme } from '@/sections/theme/theme';
import { SxProps } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { forwardRef } from 'react';

type Props = {
  open: boolean;
  onClose: any;
  width?: any;
  children: any;
  sx?: SxProps;
};

type Ref = HTMLInputElement;

export const AppModal = forwardRef<Ref, Props>(
  ({ open, onClose, width, children, sx }, ref) => {
    const style = {
      position: 'absolute' as 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '100%',
      bgcolor: 'background.paper',
      border: '2px solid F4F4F4',
      boxShadow: 24,
      padding: '20px 6px',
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
            '& .main-modal-content': {
              maxHeight: 'calc(100vh - 200px)',
              overflow: 'auto',
              paddingX: 2,
              mt: 1,
              mb: 1,
            },
          }}
          ref={ref}
        >
          {children}
        </Box>
      </Modal>
    );
  }
);

AppModal.displayName = 'AppModal';
