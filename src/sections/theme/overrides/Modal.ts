import { Components, Theme } from '@mui/material';

export const MuiModal: Components<Omit<Theme, 'components'>> = {
  MuiModal: { defaultProps: { disableScrollLock: true } },
};
