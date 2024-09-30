import { IThemeCustom } from '@/sections/theme/theme';
import { FormatUtil } from '@/utils/format';
import { styled, Typography, Stack, SxProps } from '@mui/material';
import { useTranslations } from 'next-intl';

type Props = {
  balance: number | string | null;
  fontSize?: number;
  fontSizeLabel?: number;
  label?: string;
  flexDirection?: 'row' | 'column';
  type?: string;
  sx?: SxProps;
};

const TitleTotal = styled(Typography)(({ theme }) => ({
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;

const LabelAmount = styled(Typography)(() => ({
  fontWeight: 700,
  color: 'rgb(25, 118, 210)',
}));

export const BalanceLabelValue = ({
  balance,
  fontSize = 18,
  fontSizeLabel = 14,
  label,
  flexDirection = 'row',
  type = 'USDT',
  sx = {},
}: Props) => {
  const t = useTranslations('index');
  return (
    <Stack
      flexDirection={flexDirection}
      gap={0.5}
      alignItems={'center'}
      sx={sx}
    >
      <TitleTotal
        component='span'
        fontSize={fontSizeLabel}
      >{`${label || t('balance')}: `}</TitleTotal>
      <LabelAmount fontSize={fontSize}>
        {`${FormatUtil.formatCurrency(balance, 0, 2)} `}
        <span style={{ color: 'rgb(69,100,132)' }}>{type}</span>
      </LabelAmount>
    </Stack>
  );
};
