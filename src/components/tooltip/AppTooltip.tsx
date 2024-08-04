import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import { styled } from '@mui/material/styles';

export type AppTooltipProps = TooltipProps & {
  disabled?: boolean;
};

export const AppToolTipsComponent = ({
  className,
  children,
  disabled,
  ...props
}: AppTooltipProps) => {
  return disabled ? (
    children
  ) : (
    <Tooltip {...props} classes={{ popper: className }}>
      {children}
    </Tooltip>
  );
};

export const AppTooltip = styled(AppToolTipsComponent)(({ theme }) => ({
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
})) as typeof AppToolTipsComponent;
