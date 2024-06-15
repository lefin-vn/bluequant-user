import { SvgIcon, SvgIconProps, SxProps } from '@mui/material';
import clsx from 'clsx';

export const AppSvgIcon = ({
  width,
  height,
  icon,
  sx = {},
  ...props
}: {
  width: number;
  height: number;
  icon: any;
  sx?: SxProps;
} & SvgIconProps) => {
  return (
    <SvgIcon
      onClick={props?.onClick}
      className={clsx(props?.onClick && 'hv')}
      viewBox={`0 0 ${width} ${height}`}
      sx={{ width, height, cursor: props?.onClick && 'pointer' }}
    >
      {icon}
    </SvgIcon>
  );
};
