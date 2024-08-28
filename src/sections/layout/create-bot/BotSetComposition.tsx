import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { BotTemporaryAlphaCard } from '@/sections/bot-detail/BotTemporaryAlphaCard';
import { CompositionState, CompositionUtil } from '@/utils/composition';
import { Box, FormControl, MenuItem, Select, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

type BotCompositionProps = {
  alphas: AlphaDto[];
  stateComposition: CompositionState[];
  setStateComposition?: (state: CompositionState[]) => void;
};

export const BotSetComposition = ({
  alphas,
  stateComposition,
  setStateComposition,
}: BotCompositionProps) => {
  const [algorithm, setAlgorithm] = useState('custom');
  const { algorithms } = useAppSelector(getBotSlice);
  const t = useTranslations('index');

  const handleChangeComposition = (newItem: CompositionState) => {
    const newState = stateComposition.map((item) => {
      if (item.id === newItem.id) {
        return newItem;
      }
      return item;
    });
    console.log('newState', newItem);
    setStateComposition && setStateComposition(newState);
  };

  const handleSelect = (e: any) => {
    if (e.target.value === 'equal') {
      handleCalculateEqual();
    }
    setAlgorithm(e.target.value);
  };

  const handleCalculateEqual = () => {
    const newComposition = CompositionUtil.equalWeight(stateComposition);
    setStateComposition && setStateComposition(newComposition);
  };
  return (
    <CardWhiteShadow sx={{ marginBottom: 2.5, p: 2 }}>
      <Box
        sx={(theme) => ({
          pt: 2,
          px: 3,
          [theme.breakpoints.down('sm')]: { pt: 1.5 },
        })}
      >
        <Box>
          <Typography mb={1} component='p'>
            {t('algorithm')}
          </Typography>
          <FormControl fullWidth>
            <Select
              value={algorithm}
              onChange={handleSelect}
              MenuProps={{
                className: 'over-header app-select',
              }}
            >
              <MenuItem value='equal'>{t('equal_weigh')}</MenuItem>
              <MenuItem value='custom'>
                {t('custom_val', { value: '' })}
              </MenuItem>
              {React.Children.toArray(
                algorithms.map((item) => (
                  <MenuItem value={item.id}>{item.name}</MenuItem>
                ))
              )}
            </Select>
          </FormControl>
        </Box>
        <Box mt={2}>
          <Typography>{t('alpha')}</Typography>
          <AppGrid
            container
            sx={(theme) => ({
              pt: 2,
              [theme.breakpoints.down('sm')]: { pt: 1.5 },
            })}
            spacing={1}
          >
            {React.Children.toArray(
              alphas?.map((item, index) => (
                <AppGrid key={index} xs={12} sm={6}>
                  <BotTemporaryAlphaCard
                    alphaStatistic={item.alphaStatistic}
                    alpha={item}
                    structureVal={stateComposition[index]?.percent}
                    showInputSetComposition
                    handleChangeComposition={handleChangeComposition}
                  />
                </AppGrid>
              ))
            )}
          </AppGrid>
        </Box>
      </Box>
    </CardWhiteShadow>
  );
};
