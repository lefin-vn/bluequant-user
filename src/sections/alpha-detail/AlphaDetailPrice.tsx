'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { Alert, Button, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';
import { ModalBuyAlpha } from '@/components/modal/ModalBuyAlpha';
import { useVisible } from '@/hooks/use-visible';
import { ServerSideContext } from '@/context/ServerSideContext';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { HelperUtil } from '@/utils/helper';

export function AlphaDetailPrice() {
  const t = useTranslations('index');
  const {
    open: openModalPrice,
    handleOpen: handleOpenModalPrice,
    handleClose: handleCloseModalPrice,
  } = useVisible();

  const { alpha } = useContext(ServerSideContext);
  const { myProfile } = useAppSelector(getUserSlice);
  const alphaStatistic = alpha?.alphaStatistic;
  const showBtnBuy = () => {
    if (!alpha?.owner && alpha?.isSelling) {
      return !HelperUtil.isOwnerAlpha(myProfile?.id, alpha as any);
    }
    if (alpha?.isSelling) return true;
    if (!alpha?.isSelling) return false;
  };
  return (
    <CardWhiteShadow sx={{ mt: 2 }}>
      <Typography variant={'body2Semi' as any} sx={{ color: '#6F767E' }}>
        {t('price')}
        {` (USDT)`}
      </Typography>
      {alpha?.price ? (
        <Typography variant={'h4' as any} sx={{ mt: 0.5 }}>
          {`${alpha?.price} USDT`}
        </Typography>
      ) : (
        <Alert severity='warning' sx={{ padding: '0 10px', marginTop: '6px' }}>
          Price is currently not available
        </Alert>
      )}

      {showBtnBuy() && alpha?.tokenId && (
        <Button
          className='custom'
          variant='contained'
          sx={{ mt: 3, width: '100%' }}
          onClick={handleOpenModalPrice}
        >
          {t('buy_alpha')}
        </Button>
      )}
      {alpha?.tokenId && (
        <ModalBuyAlpha
          open={openModalPrice}
          handleClose={handleCloseModalPrice}
          alpha={alpha}
        />
      )}
    </CardWhiteShadow>
  );
}
