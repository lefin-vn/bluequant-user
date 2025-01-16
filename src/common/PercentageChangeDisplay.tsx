import { FormatUtil } from '@/utils/format';
import { SxProps, Typography } from '@mui/material';

export const PercentageChangeDisplay = ({
  percentage,
  variant = 'h4',
  sx,
}: {
  percentage: number;
  variant?: string;
  sx?: SxProps;
}) => {
  const isPositive = percentage >= 0;
  return (
    <Typography
      variant={variant as any}
      sx={{ ...sx, color: isPositive ? '#0F8A6F' : '#D2311B', fontWeight: 600 }}
    >
      {`${isPositive ? '' : '-'}${FormatUtil.formatPercentage(Math.abs(percentage))}%`}
    </Typography>
  );
};
