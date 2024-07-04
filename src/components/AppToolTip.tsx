import * as React from 'react';
import { styled } from '@mui/material/styles';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';

export const AppTooltip = styled(
  ({ className, children, ...props }: TooltipProps) => (
    <Tooltip {...props} classes={{ popper: className }}>
      {children}
    </Tooltip>
  )
)(({ theme }) => ({
  [`&.white-color .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#5a5b5b',
    color: 'white',
    boxShadow: theme.shadows[1],
    fontSize: 13,
  },
  [`&.white-color .${tooltipClasses.arrow}`]: {
    color: '#5a5b5b',
  },
  [`&.primary .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    boxShadow: theme.shadows[1],
  },
  [`&.primary .${tooltipClasses.arrow}`]: {
    color: theme.palette.primary.main,
  },
})) as typeof Tooltip;
