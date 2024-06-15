import { IconButton, IconButtonProps, SvgIcon } from '@mui/material';

export const IconButtonSvg = ({
  width,
  height,
  icon,
  ...props
}: {
  width: number;
  height: number;
  icon: any;
} & IconButtonProps) => {
  return (
    <IconButton {...props}>
      <SvgIcon viewBox={`0 0 ${width} ${height}`} sx={{ width, height }}>
        {icon}
      </SvgIcon>
    </IconButton>
  );
};
