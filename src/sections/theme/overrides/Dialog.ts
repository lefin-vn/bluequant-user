import { Components, Theme } from '@mui/material';

export const MuiDialog: Components<Omit<Theme, 'components'>> = {
  MuiDialog: { defaultProps: { disableScrollLock: true } },
};
