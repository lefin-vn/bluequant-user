import { FormatUtil } from '@/utils/format';
import { Typography } from '@mui/material';

export const AmountChangeDisplay = ({
  amount,
  variant = 'h4',
}: {
  amount: number;
  variant?: string;
}) => {
  const isPositive = amount >= 0;
  return (
    <Typography
      variant={variant as any}
      sx={{ color: isPositive ? '#0F8A6F' : '#D2311B', fontWeight: 600 }}
    >
      {`${isPositive ? '' : '-'}${FormatUtil.formatPercentage(Math.abs(amount))} USDT`}
    </Typography>
  );
};
