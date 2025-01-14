import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppModal } from '@/components/modal/AppModal';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDetailPnlChart } from '@/sections/bot-detail/BotDetailPnlChart';
import { BotDetailStats } from '@/sections/bot-detail/BotDetailStats';
import { IThemeCustom } from '@/sections/theme/theme';
import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseSquareSvg } from '../svgs/CloseFilter';
import { useAppSelector } from '@/redux/store';
import { getBotSlice } from '@/redux/slices/bot-slice';

const CloseBtn = styled(Button)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  '& svg': {
    border: '1px solid #7F85964D',
    borderRadius: 8,
    marginRight: 8,
  } as SxProps,
}));

const BoxNav = styled(Stack)(({ theme }) => ({
  position: 'sticky',
  backgroundColor: '#ffffff',
  padding: '0px 24px',
  alignItems: 'center',
  zIndex: 1,
  [theme.breakpoints.down('sm')]: {
    padding: '0px 12px',
  },
}));

export function ModalReviewSelectAlpha({
  open,
  onClose,
  alphas = [],
  handleSaveChange,
  isRunBacktest,
  setIsLoading,
  algorithm,
  setAlgorithm,
}: {
  open: boolean;
  onClose?: any;
  alphas: AlphaDto[];
  handleSaveChange: (alphas: AlphaDto[]) => void;
  isRunBacktest?: boolean;
  setIsLoading?: (value: boolean) => void;
  setAlgorithm?: (value: number) => void;
  algorithm?: number;
}) {
  const [alphasChecked, setAlphasChecked] = useState(alphas);
  const { algorithms } = useAppSelector(getBotSlice);
  const t = useTranslations('index');
  const bottomRef = React.useRef<any>();
  const [isShowChart, setIsShowChart] = useState(false);
  const onSelect = (alpha: AlphaDto, isChecked) => {
    isChecked
      ? setAlphasChecked((alphasChecked) => [...alphasChecked, alpha])
      : setAlphasChecked((alphasChecked) =>
          alphasChecked.filter((a) => a.id !== alpha.id)
        );
  };

  useEffect(() => {
    alphas && setAlphasChecked(alphas);
  }, [alphas, open]);

  const handleRunBacktest = () => {
    setIsLoading && setIsLoading(true);
    setTimeout(() => {
      setIsLoading && setIsLoading(false);
      setIsShowChart(true);
      setTimeout(() => {
        if (bottomRef.current) {
          bottomRef.current?.scrollTo({
            top: 0,
            behavior: 'smooth',
          });
        }
      }, 200);
    }, 2000);
  };

  useEffect(() => {
    isShowChart && setIsShowChart(false);
  }, [open]);

  return (
    <AppModal
      width={857}
      open={open}
      onClose={onClose}
      sx={{ padding: 0, overflow: 'auto' }}
      ref={bottomRef}
    >
      <Box>
        <BoxNav justifyContent={'space-between'} top={0}>
          <Typography>Total {alphasChecked.length} alphas selected</Typography>
          <CloseBtn onClick={onClose}>
            <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
            {t('close')}
          </CloseBtn>
        </BoxNav>
        <Box className='main-modal-content'>
          <Box paddingBottom={2} paddingX={{ xs: 1.5, sm: 3 }}>
            {setAlgorithm && (
              <Grid item xs={6}>
                <Typography
                  variant={'body2Semi' as any}
                  sx={{ mb: 1 }}
                  component={'p'}
                >
                  Algorithm
                </Typography>
                <FormControl fullWidth>
                  <Select
                    value={algorithm}
                    MenuProps={{
                      className: 'over-header app-select',
                    }}
                    onChange={(e) => setAlgorithm(e.target.value as number)}
                  >
                    {React.Children.toArray(
                      algorithms.map((item) => (
                        <MenuItem value={item.id}>{item.name}</MenuItem>
                      ))
                    )}
                  </Select>
                </FormControl>
              </Grid>
            )}

            {isShowChart && (
              <>
                <Typography
                  variant={'body2Semi' as any}
                  sx={{ marginY: 1 }}
                  component={'p'}
                >
                  Backtest
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={8}>
                    <BotDetailPnlChart widthToggle={150} />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <BotDetailStats />
                  </Grid>
                </Grid>
              </>
            )}

            <Box>
              <Typography
                variant={'body2Semi' as any}
                sx={{ marginY: 1 }}
                component={'p'}
              >
                {t('alpha')}
              </Typography>
              <CardAlphaGridShare
                itemProps={{ xs: 12, sm: 4 }}
                alphas={alphas}
                alphaCardProps={{
                  enableCheckBox: true,
                  enableFollowHeart: false,
                  showBtnBuy: false,
                  onCheckSelect: onSelect,
                  unCheckedRed: true,
                }}
                alphasChecked={alphasChecked}
                overflowLazyLoad
              />
            </Box>
          </Box>
        </Box>

        <BoxNav height={64} bottom={0} justifyContent='space-between'>
          <Box>
            {isRunBacktest && (
              <Button variant='outlined' onClick={handleRunBacktest}>
                Run backtest
              </Button>
            )}
          </Box>
          <Stack spacing={2}>
            <Button
              variant='outlined'
              onClick={onClose}
              sx={{
                width: '80px',
              }}
            >
              {t('cancel')}
            </Button>
            <Button
              className='custom'
              variant='contained'
              sx={{
                width: '80px',
              }}
              onClick={() => {
                handleSaveChange(alphasChecked);
                onClose();
              }}
            >
              {t('save')}
            </Button>
          </Stack>
        </BoxNav>
      </Box>
    </AppModal>
  );
}
