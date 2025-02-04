import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { Chip, Stack, svgIconClasses } from '@mui/material';
import { useTranslations } from 'next-intl';
import { CustomTooltip } from './CustomTooltip';
import { defaultStyleChipStatus } from '@/components/chip/AppChip';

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
      case AlphaStatus.FAIL:
        return 'error';
      case AlphaStatus.APPROVE:
        return 'success';
    }
  };

  return (
    <Stack justifyContent='space-between' mb={2}>
      <Stack direction='column' alignItems='center'>
        <CustomTooltip title={titleStatusTooltip(alpha?.status)}>
          <Chip
            label={alpha?.status}
            color={colorStatus(alpha?.status as string)}
            sx={{
              ...defaultStyleChipStatus,
              cursor: 'pointer',
              fontSize: 10,
              marginTop: '2px',
              padding: '1px 0',
            }}
          />
        </CustomTooltip>
      </Stack>

      <Stack direction='column' alignItems='center'>
        <CustomTooltip
          title={
            alpha?.isSelling
              ? t('currently_being_sold')
              : t('please_update_the_selling_status')
          }
        >
          <Chip
            sx={{
              cursor: 'pointer',
              ...defaultStyleChipStatus,
              [`& > .${svgIconClasses.root}`]: {
                fontSize: 10,
              },
              fontSize: '10px',
              padding: '1px 0',
              marginTop: '2px',
            }}
            label={alpha?.isSelling ? t('is_selling') : t('not_for_sale')}
            color={alpha?.isSelling ? 'primary' : 'warning'}
          />
        </CustomTooltip>
      </Stack>
      <Stack direction='column' alignItems='center'>
        <CustomTooltip
          title={alpha?.tokenId ? t('minted') : t('alpha_need_minted')}
        >
          <Chip
            sx={{
              cursor: 'pointer',
              ...defaultStyleChipStatus,
              [`& > .${svgIconClasses.root}`]: {
                fontSize: 10,
              },
              fontSize: '10px',
              marginTop: '2px',
              padding: '1px 0',
            }}
            label={alpha?.tokenId ? t('minted') : t('not_minted')}
            color={alpha?.tokenId ? 'primary' : 'warning'}
          />
        </CustomTooltip>
      </Stack>
    </Stack>
  );
};
