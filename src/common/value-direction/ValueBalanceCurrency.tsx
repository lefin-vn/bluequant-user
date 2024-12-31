import { FormatUtil } from '@/utils/format';
import { Typography, TypographyProps } from '@mui/material';

type Props = {
  text?: string;
  value?: number;
} & TypographyProps;
export const ValueBalanceCurrency = ({
  text = 'USDT',
  value = 0,
  ...props
}: Props) => {
  return (
    <Typography variant='h5' component='span' {...props}>
      <span style={{ color: 'rgb(25, 118, 210)' }}>
        {` ${FormatUtil.formatCurrency(value, 0)} `}
      </span>
      <span style={{ color: 'rgb(69,100,132)', fontSize: '22px' }}>{text}</span>
    </Typography>
  );
};
