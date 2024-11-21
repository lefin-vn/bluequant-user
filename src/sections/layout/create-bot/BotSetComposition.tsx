import { AppGrid } from '@/components/Grid';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import { BotTemporaryAlphaCard } from '@/sections/bot-detail/BotTemporaryAlphaCard';
import { CompositionState } from '@/utils/composition';
import { Box, FormControl, MenuItem, Select, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import LazyLoad from 'react-lazyload';

type BotCompositionProps = {
  alphas: AlphaDto[];
  stateComposition: CompositionState[];
  setStateComposition?: (state: CompositionState[]) => void;
  algorithm: number;
  setAlgorithm: (value: number) => void;
};

export const BotSetComposition = ({
  alphas,
  stateComposition,
  setStateComposition,
  algorithm,
  setAlgorithm,
}: BotCompositionProps) => {
  const { algorithms } = useAppSelector(getBotSlice);
  const t = useTranslations('index');

  const handleChangeComposition = (newItem: CompositionState) => {
    const newState = stateComposition.map((item) => {
      if (item.id === newItem.id) {
        return newItem;
      }
      return item;
    });
    setStateComposition && setStateComposition(newState);
  };

  const handleSelect = (e: any) => {
    setAlgorithm(e.target.value as number);
  };
  return (
    <Box
      sx={(theme) => ({
        pt: 2,
        px: 3,
        [theme.breakpoints.down('sm')]: { padding: 0, background: 'unset' },
        background: '#fff',
      })}
    >
      <Box>
        <Typography mb={1} component='p'>
          {t('algorithm')}
        </Typography>
        <FormControl fullWidth>
          <Select
            value={algorithm || ''}
            displayEmpty
            onChange={handleSelect}
            sx={{
              '& .MuiSelect-select': { backgroundColor: '#fff' },
            }}
          >
            <MenuItem value={''}>None</MenuItem>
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
              <AppGrid key={index} xs={12} sm={4}>
                <LazyLoad style={{ height: '100%' }} height={200} offset={200}>
                  <BotTemporaryAlphaCard
                    alphaStatistic={item.alphaStatistic}
                    alpha={item}
                    structureVal={stateComposition[index]?.percent}
                    showInputSetComposition={!algorithm}
                    handleChangeComposition={handleChangeComposition}
                    isShowCompositionVal={!algorithm}
                  />
                </LazyLoad>
              </AppGrid>
            ))
          )}
        </AppGrid>
      </Box>
    </Box>
  );
};
