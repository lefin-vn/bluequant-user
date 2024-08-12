import { CardAlphaGridShare } from '@/common/alpha/CardAlphaGrid';
import { AppModal } from '@/components/modal/AppModal';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { BotDetailPnlChart } from '@/sections/bot-detail/BotDetailPnlChart';
import { BotDetailStats } from '@/sections/bot-detail/BotDetailStats';
import { IThemeCustom } from '@/sections/theme/theme';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseSquareSvg } from '../svgs/CloseFilter';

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
}));

export function ModalReviewSelectAlpha({
  open,
  onClose,
  alphas = [],
  handleSaveChange,
  isRunBacktest,
  setIsLoading,
}: {
  open: boolean;
  onClose?: any;
  alphas: AlphaDto[];
  handleSaveChange: (alphas: AlphaDto[]) => void;
  isRunBacktest?: boolean;
  setIsLoading?: (value: boolean) => void;
}) {
  const [alphasChecked, setAlphasChecked] = useState(alphas);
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
            top: 2500,
            behavior: 'smooth',
          });
        }
      }, 200);
    }, 2000);
  };

  return (
    <AppModal
      width={857}
      open={open}
      onClose={onClose}
      sx={{ padding: 0, overflow: 'auto' }}
      ref={bottomRef}
    >
      <Box>
        <BoxNav
          paddingTop='8px !important'
          justifyContent={'space-between'}
          top={0}
        >
          <Typography>Total {alphas.length} alphas selected</Typography>
          <CloseBtn onClick={onClose}>
            <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
            {t('close')}
          </CloseBtn>
        </BoxNav>
        <Box paddingY={2} paddingX={3}>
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

          {isShowChart && (
            <Box mt={3} sx={{ width: '100%' }}>
              <Typography
                variant={'body2Semi' as any}
                sx={{ mb: 1 }}
                component={'p'}
              >
                Backtest
              </Typography>
              <BotDetailPnlChart isHiddeninceDOB />
              <Box marginY={3}>
                <BotDetailStats />
              </Box>
            </Box>
          )}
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
