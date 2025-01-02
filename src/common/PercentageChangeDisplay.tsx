import { FormatUtil } from '@/utils/format';
import { Typography } from '@mui/material';

export const PercentageChangeDisplay = ({
  percentage,
  variant = 'h4',
}: {
  percentage: number;
  variant?: string;
}) => {
  const isPositive = percentage >= 0;
  return (
    <Typography
      variant={variant as any}
      sx={{ color: isPositive ? '#0F8A6F' : '#D2311B', fontWeight: 600 }}
    >
      {`${isPositive ? '' : '-'}${FormatUtil.formatPercentage(Math.abs(percentage))}%`}
    </Typography>
  );
};
