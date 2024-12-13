import { AppTooltip } from '@/components/tooltip/AppTooltip';
import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { FormatUtil } from '@/utils/format';
import { HelperUtil } from '@/utils/helper';
import { Button, Chip, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { BuyInfoStackProps } from './interface';

const AlphaChip = ({ title, background, label }) => {
  return (
    <AppTooltip
      title={title}
      arrow
      sx={{
        '& .MuiTooltip-tooltip': {
          background: background,
          color: 'white',
        },
        '& .MuiTooltip-arrow': {
          color: background,
        },
      }}
    >
      <Chip
        label={label}
        sx={{
          '& .MuiChip-label': {
            padding: '2px 8px',
          },
          height: '22px',
          fontSize: '13px',
          background: background,
          color: 'white',
          minWidth: '60px',
        }}
      />
    </AppTooltip>
  );
};

const AlphaChipStatus = ({ status }) => {
  const t = useTranslations('index');

  switch (status) {
    case AlphaStatus.PENDING:
      return (
        <AlphaChip
          title={t('alpha_is_awaiting_approval')}
          label={'Pending'}
          background={'#e45f35e6'}
        />
      );
    case AlphaStatus.REJECT:
      return (
        <AlphaChip
          title={t('alpha_is_rejected')}
          label={'Reject'}
          background={'#D2311B'}
        />
      );
    default:
      return <></>;
  }
};

export const BuyInfoStack = ({
  alpha,
  showBtnBuy,
  isOwner,
  buyAlpha,
  isOnProfile,
}: BuyInfoStackProps) => {
  const t = useTranslations('index');

  const canBuy =
    alpha?.status === AlphaStatus.APPROVE && alpha?.tokenId && alpha?.isSelling;

  return (
    <Stack
      justifyContent='space-between'
      sx={{ width: '100%', mt: 1.8 }}
      alignItems='center'
    >
      <Typography variant={'body' as any} component='div'>
        <span>{t('price')}: </span>
        {FormatUtil.formatCurrency(alpha?.price, 0)} USDT
      </Typography>
      {showBtnBuy && canBuy && (
        <Button
          sx={{ height: 30 }}
          disabled={isOwner}
          className='custom'
          variant='contained'
          onClick={(e) => {
            e.preventDefault();
            HelperUtil.checkLogin(() => buyAlpha());
          }}
        >
          {t('buy')}
        </Button>
      )}
      {!canBuy && !isOnProfile && <AlphaChipStatus status={alpha?.status} />}
    </Stack>
  );
};
