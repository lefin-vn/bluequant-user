import { AppModal } from '@/components/modal/AppModal';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { IThemeCustom } from '@/sections/theme/theme';
import { Box, Button, Stack, SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AppSvgIcon } from '../icon/SvgIcon';
import { CloseSquareSvg } from '../svgs/CloseFilter';
import { BotCompositions } from '@/dto/bot-dto/bot-dto';
import { AppGrid } from '../Grid';
import React, { useState, useEffect } from 'react';
import { BotTemporaryAlphaCard } from '@/sections/bot-detail/BotTemporaryAlphaCard';
import { CompositionState, CompositionUtil } from '@/utils/composition';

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
  backgroundColor: '#ffffff',
  padding: '0px 24px',
  alignItems: 'center',
  zIndex: 1,
}));

export function ModalSetBotComposition({
  open,
  onClose,
  botCompositions = [],
}: {
  open: boolean;
  onClose?: any;
  botCompositions: BotCompositions[];
}) {
  const t = useTranslations('index');
  const defaultComposition = botCompositions.map((item) => ({
    id: item?.alphaId,
    percent: item?.value || 0,
  }));
  const [stateComposition, setStateComposition] =
    useState<CompositionState[]>(defaultComposition);

  const recalculatePercentages = (newItem: CompositionState) => {
    const newState = stateComposition.map((item) => {
      if (item.id === newItem.id) {
        return newItem;
      }
      return item;
    });
    const newComposition = CompositionUtil.recalculatePercentages(newState);

    setStateComposition(newComposition);
  };

  const handleCalculateEqual = () => {
    const newComposition = CompositionUtil.equalWeight(stateComposition);
    setStateComposition(newComposition);
  };

  useEffect(() => {
    open && setStateComposition(defaultComposition);
  }, [open]);

  return (
    <AppModal
      width={857}
      open={open}
      onClose={onClose}
      sx={{ padding: 0, overflow: 'auto' }}
    >
      <Box>
        <BoxNav
          paddingTop='8px !important'
          justifyContent={'space-between'}
          top={0}
        >
          <Typography>
            {t('total_alphas_val', { value: botCompositions?.length })}
          </Typography>
          <CloseBtn onClick={onClose}>
            <AppSvgIcon width={24} height={24} icon={<CloseSquareSvg />} />
            {t('close')}
          </CloseBtn>
        </BoxNav>

        <Box
          sx={(theme) => ({
            pt: 3,
            px: 3,
            [theme.breakpoints.down('sm')]: { pt: 1.5 },
            overflowY: 'scroll',
            maxHeight: 'calc(100vh - 200px)',
          })}
        >
          <AppGrid
            container
            sx={(theme) => ({
              pt: 3,
              [theme.breakpoints.down('sm')]: { pt: 1.5 },
            })}
            spacing={1}
          >
            {React.Children.toArray(
              botCompositions?.map((item, index) => (
                <AppGrid key={index} xs={12} sm={6}>
                  <BotTemporaryAlphaCard
                    alphaStatistic={item.alpha.alphaStatistic}
                    alpha={item.alpha}
                    structureVal={stateComposition[index]?.percent}
                    showInputSetComposition
                    recalculatePercentages={recalculatePercentages}
                  />
                </AppGrid>
              ))
            )}
          </AppGrid>
        </Box>

        <BoxNav height={64} bottom={0} justifyContent='space-between'>
          <Stack spacing={2}>
            <Button
              variant='outlined'
              className='custom'
              onClick={handleCalculateEqual}
            >
              {t('equal_weigh')}
            </Button>
          </Stack>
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
