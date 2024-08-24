import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { FormatUtil } from '@/utils/format';
import { Chip, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { CustomTooltip } from './CustomTooltip';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export const AlphaStateInfoStack = ({ alpha }) => {
  const t = useTranslations('index');

  const titleStatusTooltip = (status) => {
    switch (status) {
      case AlphaStatus.PENDING:
        return t('alpha_is_awaiting_approval');
      case AlphaStatus.REJECT:
        return t('alpha_is_rejected');
    }
  };

  const colorStatus = (status: string) => {
    switch (status) {
      case AlphaStatus.REJECT:
        return 'error';
      case AlphaStatus.PENDING:
        return 'warning';
      case AlphaStatus.APPROVE:
        return 'success';
    }
  };

  return (
    <Stack justifyContent='space-between' mb={2}>
      <Stack direction='column' alignItems='center'>
        <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
          {t('status')}
        </Typography>
        <CustomTooltip title={titleStatusTooltip(alpha?.status)}>
          <Chip
            label={alpha?.status}
            color={colorStatus(alpha?.status as string)}
            variant='outlined'
            sx={{
              cursor: 'pointer',
              fontSize: 10,
              height: 15,
              marginTop: '2px',
              borderRadius: 1,
              '& .MuiChip-label': {
                padding: '0 5px',
              },
            }}
          />
        </CustomTooltip>
      </Stack>

      <Stack direction='column' alignItems='center'>
        <Typography
          sx={{ fontWeight: 400, fontSize: '12px', marginBottom: '2px' }}
        >
          {FormatUtil.capitalizeFirstLetter(t('is_selling'))}
        </Typography>
        {alpha?.isSelling ? (
          <CheckIcon sx={{ color: '#66aee3', fontSize: '15px' }} />
        ) : (
          <CloseIcon sx={{ color: '#ff00009e', fontSize: '15px' }} />
        )}
      </Stack>
      <Stack direction='column' alignItems='center'>
        <Typography
          sx={{ fontWeight: 400, fontSize: '12px', marginBottom: '2px' }}
        >
          {FormatUtil.capitalizeFirstLetter(t('is_minted'))}
        </Typography>
        {alpha?.tokenId ? (
          <CheckIcon sx={{ color: '#66aee3', fontSize: '15px' }} />
        ) : (
          <CloseIcon sx={{ color: '#ff00009e', fontSize: '15px' }} />
        )}
      </Stack>
    </Stack>
  );
};
