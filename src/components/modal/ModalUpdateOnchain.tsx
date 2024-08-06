import { FormikInputField } from '@/components/formik/FormikInputField';
import { BuyAlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { alphaRequest } from '@/request/alpha.request';
import { IThemeCustom } from '@/sections/theme/theme';
import { BQMarketContract } from '@/utils/contract/bq-market.contract';
import { GenerateUtil } from '@/utils/generate';
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputBase,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { ethers } from 'ethers';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { ModalAlphaSuccessfully } from './ModalAlphaSuccessfully';
import { useVisible } from '@/hooks/use-visible';

const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;
const buyNFTAddress = process.env.NEXT_PUBLIC_BQ_MARKET_ADDRESS || '';

export const ModalUpdateOnchain = ({ open, handleClose, alpha, setAlpha }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const t = useTranslations('index');
  const {
    open: visibleModalUpdateOnChainSuccessfully,
    handleOpen: openModalUpdateOnChainSuccessfully,
    handleClose: closeModalUpdateOnChainSuccessfully,
  } = useVisible();
  const formik = useFormik<{
    price: number;
    isSelling: boolean;
  }>({
    initialValues: {
      price: alpha?.price,
      isSelling: alpha?.isSelling,
    },
    validationSchema: Yup.object({
      price: Yup.number()
        .min(1, GenerateUtil.requireMsg(t, 'price_positive'))
        .required(GenerateUtil.requireMsg(t, 'price')),
    }),
    onSubmit: async ({ isSelling, price }) => {
      handleUpdateAlpha({
        tokenId: alpha?.tokenId,
        isSelling,
        price,
      });
    },
    validateOnBlur: false,
  });

  const handleUpdateAlpha = async ({
    tokenId,
    isSelling,
    price,
  }: {
    tokenId: number;
    isSelling: boolean;
    price: number;
  }) => {
    try {
      setLoading(true);
      const bqMarketContract = new BQMarketContract(
        new ethers.BrowserProvider(window.ethereum) as any,
        buyNFTAddress
      );
      const priceInWei = ethers.parseUnits(price.toString(), 18);
      await bqMarketContract.updateAlphaMarket(tokenId, isSelling, priceInWei);
      openModalUpdateOnChainSuccessfully();
      const res = await alphaRequest.alphaDetail(alpha?.id);
      setAlpha(res);
    } catch (e: any) {
      console.log(e);
    } finally {
      handleClose();
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      formik.setValues({
        price: alpha?.price,
        isSelling: alpha?.isSelling,
      });
    }
  }, [open]);
  return (
    <>
      <Dialog
        open={open}
        keepMounted
        onClose={handleClose}
        aria-describedby='alert-dialog-slide-description'
      >
        <Box
          sx={{
            p: 0.5,
            py: 0.5,
            width: { xs: '100%', sm: 510 },
            minHeight: { xs: 100, sm: 290 },
          }}
        >
          {loading ? (
            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: { xs: 100, sm: 350 },
              }}
            >
              <CircularProgress />
              <Typography variant='h6' sx={{ marginTop: 3 }}>
                {GenerateUtil.pleaseMsg(
                  t,
                  BuyAlphaStatus.WAIT_ACCEPT_TRANSACTION
                )}
              </Typography>
            </Box>
          ) : (
            <>
              <DialogTitle textAlign={'center'}>
                <Typography variant='h5'>
                  {t('update_alpha_on-chain')}
                </Typography>
              </DialogTitle>
              <DialogContent
                sx={{
                  overflowY: 'auto',
                  maxHeight: '300px',
                }}
              >
                <DialogContentText id='alert-dialog-slide-description'>
                  <Grid container>
                    <Grid item xs={12}>
                      <Box>
                        <FilterLabel component='label'>
                          {t('price')}
                          {` (USDT)`}
                        </FilterLabel>
                        <Stack spacing={1}>
                          <FormikInputField
                            name='price'
                            type='number'
                            placeholder={GenerateUtil.placeholder(t, 'price')}
                            formik={formik}
                            inputField={InputBase}
                          />
                        </Stack>
                        {formik.touched.price && formik.errors.price && (
                          <FormHelperText error id='helper-text-price'>
                            {String(formik.errors.price)}
                          </FormHelperText>
                        )}
                      </Box>
                    </Grid>
                    {/* {alpha.status === AlphaStatus.APPROVE && ( */}
                    <Grid item xs={12}>
                      <Box mt={2}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formik.values.isSelling}
                              onChange={() =>
                                formik.setFieldValue(
                                  'isSelling',
                                  !formik.values.isSelling
                                )
                              }
                              name='isSelling'
                            />
                          }
                          label={
                            <Typography
                              variant='body1'
                              fontWeight='bold'
                              color='textPrimary'
                            >
                              {t('is_selling')}
                            </Typography>
                          }
                        />
                      </Box>
                    </Grid>
                    {/* )} */}
                  </Grid>
                </DialogContentText>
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
                    onClick={() => formik.handleSubmit()}
                  >
                    {t('save')}
                  </Button>
                </Stack>
              </DialogActions>
            </>
          )}
        </Box>
      </Dialog>
      <ModalAlphaSuccessfully
        handleClose={closeModalUpdateOnChainSuccessfully}
        open={visibleModalUpdateOnChainSuccessfully}
        title={t('update_on_chain_successfully')}
      />
    </>
  );
};
