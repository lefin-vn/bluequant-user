import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { Chip, SxProps, Theme } from '@mui/material';
import { useTranslations } from 'next-intl';

export const BottomStatus = ({ status }) => {
  const t = useTranslations('index');

  const commonStyle: SxProps<Theme> = {
    marginTop: 1.5,
    width: '100%',
    borderRadius: 1,
  };

  switch (status) {
    case AlphaStatus.PENDING:
      return (
        <Chip
          label={t('alpha_is_awaiting_approval')}
          color='warning'
          variant='outlined'
          sx={commonStyle}
        />
      );
    case AlphaStatus.REJECT:
      return (
        <Chip
          label={t('alpha_is_rejected')}
          color='warning'
          variant='outlined'
          sx={commonStyle}
        />
      );
    default:
      return <></>;
  }
};
