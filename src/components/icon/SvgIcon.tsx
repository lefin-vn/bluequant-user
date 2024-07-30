import { SvgIcon, SvgIconProps, SxProps } from '@mui/material';
import clsx from 'clsx';

export const AppSvgIcon = ({
  width,
  height,
  icon,
  sx = {},
  socialLink,
  ...props
}: {
  width: number;
  height: number;
  icon: any;
  socialLink?: string;
  sx?: SxProps;
} & SvgIconProps) => {
  const handleClickSocialLink = () => {
    if (socialLink) {
      window.open(socialLink, '_blank');
    }
  };
  return (
    <SvgIcon
      onClick={socialLink ? handleClickSocialLink : props?.onClick}
      className={clsx(props?.onClick && 'hv', socialLink && 'hover')}
      viewBox={`0 0 ${width} ${height}`}
      sx={{
        width,
        height,
        cursor: (socialLink || props?.onClick) && 'pointer',
      }}
    >
      {icon}
    </SvgIcon>
  );
};
