import { Tooltip } from '@mui/material';

export const CustomTooltip = ({ title, children }) => (
  <Tooltip
    title={title}
    arrow
    componentsProps={{
      tooltip: {
        sx: {
          backgroundColor: '#66aee3',
          color: 'white',
        },
      },
      arrow: {
        sx: {
          color: '#66aee3',
        },
      },
    }}
  >
    {children}
  </Tooltip>
);
