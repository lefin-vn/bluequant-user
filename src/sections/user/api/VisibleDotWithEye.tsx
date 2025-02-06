import { HashUtil } from '@/utils/hash';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, Stack, Typography } from '@mui/material';

export const VisibleDotWithEye = ({ visible, value, callbackToggle }) => {
  return (
    <Stack style={{ paddingBottom: '20px' }} alignItems='center'>
      <Typography
        variant={'body2Semi' as any}
        minWidth={50}
        maxWidth={130}
        sx={{
          wordWrap: 'break-word',
          overflowWrap: 'break-word',
        }}
      >
        {visible ? HashUtil.aesDecrypt(value) : '******'}
      </Typography>
      <IconButton onClick={callbackToggle} sx={{ marginLeft: '7px' }}>
        {visible ? (
          <VisibilityOff sx={{ fontSize: '17px' }} />
        ) : (
          <Visibility
            sx={{
              fontSize: '17px',
              paddingBottom: '2px',
            }}
          />
        )}
      </IconButton>
    </Stack>
  );
};
