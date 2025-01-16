import { FormatUtil } from '@/utils/format';
import { Typography, TypographyProps } from '@mui/material';

type Props = {
  text?: string;
  value?: number;
  color?: string;
} & TypographyProps;
export const ValueBalanceCurrency = ({
  text = 'USDT',
  value = 0,
  color = 'rgb(25, 118, 210)',
  ...props
}: Props) => {
  return (
    <Typography
      variant='h5'
      component='span'
      fontSize={22}
      {...props}
      sx={{
        '&.highlight-number > span:last-child': {
          color: 'text.primary',
          fontWeight: 500,
        },
      }}
    >
      <span style={{ color: color }}>
        {` ${FormatUtil.formatCurrency(value, 0)} `}
      </span>
      <span style={{ color: 'rgb(69,100,132)' }}>{text}</span>
    </Typography>
  );
};
