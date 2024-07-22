import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { alphaAuthRequest } from '@/request/alpha.request';
import { IThemeCustom } from '@/sections/theme/theme';
import { BQMarketContract } from '@/utils/contract/bq-market.contract';
import CheckIcon from '@mui/icons-material/Check';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  Typography,
  CircularProgress,
} from '@mui/material';
import { ethers } from 'ethers';
import { useTranslations } from 'next-intl';
import { toast } from 'react-toastify';
import { useState } from 'react';

export const ModalMintAlpha = ({ open, handleClose, alpha }) => {
  const [loadingMintAlpha, setLoadingMintAlpha] = useState(false);

  const t = useTranslations('index');
  const buyNFTAddress = process.env.NEXT_PUBLIC_BQ_MARKET_ADDRESS || '';

  const handleMintAlpha = async () => {
    try {
      setLoadingMintAlpha(true);

      const response = await alphaAuthRequest.encodeMintAlpha(
        alpha?.id as number
      );
      const bqMarketContract = new BQMarketContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );
      const receipt = await bqMarketContract.sendTransaction(
        response,
        buyNFTAddress,
        TransactionType.MINT_ALPHA
      );
      handleClose();
      receipt && toast.success('Mint Alpha success');
    } catch (e: any) {
      toast.error(e?.data?.message);
    }
    setLoadingMintAlpha(false);
  };

  return (
    <Dialog
      open={open}
      keepMounted
      onClose={handleClose}
      aria-describedby='alert-dialog-slide-description'
    >
      {loadingMintAlpha ? (
        <Stack
          justifyContent='center'
          alignItems='center'
          width={250}
          minHeight={200}
          flexDirection={'column'}
        >
          <CircularProgress />
          <Typography variant='h6' sx={{ marginTop: 3 }}>
            In progress
          </Typography>
        </Stack>
      ) : (
        <Box
          sx={{
            p: 0.5,
            py: 0.5,
            width: { xs: '100%', sm: 510 },
            minHeight: { xs: 100, sm: 250 },
          }}
        >
          <DialogTitle textAlign={'center'}>
            <Typography variant='h5'> {t('mint_alpha')}</Typography>
          </DialogTitle>
          <DialogContent
            sx={{
              overflowY: 'auto',
              // maxHeight: '400px',
            }}
          >
            <Grid container spacing={2} mt={2} mb={4}>
              <Grid item xs={12} sm={4}>
                <Stack
                  direction='column'
                  alignItems='center'
                  justifyContent='center'
                >
                  <Typography sx={{ fontWeight: 'bold', mb: 1 }}>
                    {t('alpha_name')}{' '}
                  </Typography>
                  <Typography sx={{ textAlign: 'center', width: '100%' }}>
                    {alpha?.name}
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Stack direction='column' alignItems='center'>
                  <Typography sx={{ fontWeight: 'bold', mb: 1 }}>
                    {t('price')} (USDT)
                  </Typography>
                  <Typography>
                    {alpha?.alphaPerformance?.currentPrice}
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Stack direction='column' alignItems='center'>
                  <Typography sx={{ fontWeight: 'bold', mb: 1 }}>
                    {t('is_selling')}
                  </Typography>
                  <CheckIcon sx={{ color: 'blue' }}></CheckIcon>
                </Stack>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Stack
              justifyContent='center'
              alignItems='center'
              spacing={2}
              width={'100%'}
            >
              <Button
                variant='text'
                color='primary'
                className='custom'
                onClick={handleClose}
                sx={{ width: '20%' }}
              >
                {t('cancel')}
              </Button>
              <Button
                className='custom'
                sx={{ width: '20%' }}
                variant='contained'
                onClick={handleMintAlpha}
              >
                {t('mint')}
              </Button>
            </Stack>
          </DialogActions>
        </Box>
      )}
    </Dialog>
  );
};
