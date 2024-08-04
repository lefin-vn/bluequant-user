import { BuyAlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { TransactionType } from '@/dto/transaction-dto/transaction.enum';
import { useVisible } from '@/hooks/use-visible';
import { alphaAuthRequest, alphaRequest } from '@/request/alpha.request';
import { BQMarketContract } from '@/utils/contract/bq-market.contract';
import { GenerateUtil } from '@/utils/generate';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { ethers } from 'ethers';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { AppModal } from './AppModal';
import { ModalAlphaSuccessfully } from './ModalAlphaSuccessfully';

export const ModalMintAlpha = ({ open, handleClose, alpha, setAlpha }) => {
  const [loadingMintAlpha, setLoadingMintAlpha] = useState(false);
  const {
    open: visibleModalMintAlphaSuccessfully,
    handleOpen: openModalMintAlphaSuccessfully,
    handleClose: closeModalMintAlphaSuccessfully,
  } = useVisible();
  const t = useTranslations('index');
  const buyNFTAddress = process.env.NEXT_PUBLIC_BQ_MARKET_ADDRESS || '';

  const handleMintAlpha = async () => {
    try {
      const response = await alphaAuthRequest.encodeMintAlpha(
        alpha?.id as number
      );
      setLoadingMintAlpha(true);
      const bqMarketContract = new BQMarketContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );
      const receipt = await bqMarketContract.sendTransaction(
        response,
        buyNFTAddress,
        TransactionType.MINT_ALPHA
      );
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const res = await alphaRequest.alphaDetail(alpha?.id);
      setAlpha(res);
      handleClose();
      receipt && openModalMintAlphaSuccessfully();
    } catch (e: any) {
      toast.error(e?.data?.message);
    }
    setLoadingMintAlpha(false);
  };

  return (
    <Box>
      <AppModal open={open} onClose={handleClose}>
        {loadingMintAlpha ? (
          <Stack
            justifyContent='center'
            alignItems='center'
            height='100%'
            minHeight={580}
            flexDirection={'column'}
          >
            <CircularProgress />
            <Typography variant='h6' sx={{ marginTop: 3 }}>
              {GenerateUtil.pleaseMsg(
                t,
                BuyAlphaStatus.WAIT_ACCEPT_TRANSACTION
              )}
            </Typography>
          </Stack>
        ) : (
          <Box
            sx={{
              // width: { xs: '100%', sm: 510 },
              // minHeight: { xs: 100, sm: 250 },
              padding: '0 !important',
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
                    <Typography>{alpha?.price}</Typography>
                  </Stack>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Stack direction='column' alignItems='center'>
                    <Typography sx={{ fontWeight: 'bold', mb: 1 }}>
                      {t('is_selling')}
                    </Typography>
                    {alpha?.isSelling ? (
                      <CheckIcon sx={{ color: '#66aee3' }} />
                    ) : (
                      <CloseIcon sx={{ color: '#ff00009e' }} />
                    )}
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
                  sx={{ width: '25%' }}
                  variant='contained'
                  onClick={handleMintAlpha}
                >
                  {t('mint')}
                </Button>
              </Stack>
            </DialogActions>
          </Box>
        )}
      </AppModal>
      <ModalAlphaSuccessfully
        handleClose={closeModalMintAlphaSuccessfully}
        open={visibleModalMintAlphaSuccessfully}
        title={t('mint_alpha_successfully')}
      />
    </Box>
  );
};
