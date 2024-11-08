import { IThemeCustom } from '@/sections/theme/theme';
import { FormatUtil } from '@/utils/format';
import { styled, Typography, Stack, SxProps } from '@mui/material';
import { useTranslations } from 'next-intl';

type Props = {
  value: number | string | null;
  fontSize?: number;
  fontSizeLabel?: number;
  label?: string;
  flexDirection?: 'row' | 'column';
  sx?: SxProps;
  type?: string;
};

const TitleTotal = styled(Typography)(({ theme }) => ({
  color: (theme as IThemeCustom).palette.neutral[600],
})) as typeof Typography;

const LabelAmount = styled(Typography)(() => ({
  fontWeight: 700,
}));

export const PercentValue = ({
  value,
  fontSize = 18,
  fontSizeLabel = 14,
  label,
  flexDirection = 'row',
  sx = {},
  type = '%',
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
      >{`${label || 'Percent'}: `}</TitleTotal>
      <LabelAmount
        fontSize={fontSize}
        color={Number(value) < 0 ? '#D2311B' : '#0F8A6F'}
      >
        {Number(value) < 0
          ? `-${Math.abs(FormatUtil.formatCurrency(value, 0, 2)) || 0} ${type}`
          : `+${Math.abs(FormatUtil.formatCurrency(value, 0, 2)) || 0} ${type}`}
      </LabelAmount>
    </Stack>
  );
};
