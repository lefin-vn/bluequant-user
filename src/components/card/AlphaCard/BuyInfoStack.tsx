import { AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { FormatUtil } from '@/utils/format';
import { Button, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { BuyInfoStackProps } from './interface';

export const BuyInfoStack = ({
  alpha,
  showBtnBuy,
  isOwner,
  buyAlpha,
}: BuyInfoStackProps) => {
  const t = useTranslations('index');
  const { checkLogin } = useVerifyLogin();

  const canBuy =
    alpha?.status === AlphaStatus.APPROVE && alpha?.tokenId && alpha?.isSelling;

  return (
    <Stack justifyContent='space-between' sx={{ width: '100%', mt: 1.8 }}>
      <Typography variant={'body' as any} component='div'>
        <span>{t('price')}: </span>
        {FormatUtil.formatCurrency(alpha?.price)} USDT
      </Typography>
      {showBtnBuy && canBuy && (
        <Button
          sx={{ height: 30 }}
          disabled={isOwner}
          className='custom'
          variant='contained'
          onClick={checkLogin(() => buyAlpha())}
        >
          {t('buy')}
        </Button>
      )}
    </Stack>
  );
};
