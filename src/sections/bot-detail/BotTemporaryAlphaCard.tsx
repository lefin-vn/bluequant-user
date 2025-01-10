'use client';

import { AlphaBodyStatisticInfo } from '@/components/card/AlphaCard/AlphaBodyStatisticInfo';
import { AlphaTopInfo } from '@/components/card/AlphaCard/AlphaTopInfo';
import { BottomStatus } from '@/components/card/AlphaCard/BottomStatus';
import { IAlphaCardProps } from '@/components/card/AlphaCard/interface';
import { MainNavigation } from '@/components/card/AlphaCard/style';
import { CardWhiteShadow } from '@/components/card/Card';
import { AlphaPnlChart } from '@/components/chart/AlphaPnlChart';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { CompositionState } from '@/utils/composition';
import {
  Alert,
  Box,
  Divider,
  InputAdornment,
  InputBase,
  Stack,
  Typography,
  styled,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useEffect, useState } from 'react';

const StyleAlphaCard = styled(CardWhiteShadow)(
  ({ theme }) => ({})
) as typeof Box;

type ICompositionProps = {
  structureVal?: number;
  showInputSetComposition?: boolean;
  handleChangeComposition?: (newItem: CompositionState) => void;
  isShowCompositionVal?: boolean;
};
export function BotTemporaryAlphaCardComponent({
  alphaStatistic,
  alpha,
  enableFollowHeart = true,
  unCheckedRed = false,
  structureVal,
  showInputSetComposition,
  isShowCompositionVal = true,
  handleChangeComposition,
  isBotWaitingComposition,
}: IAlphaCardProps & ICompositionProps) {
  const [compositionVal, setCompositionVal] = useState(structureVal || 0);
  const isRedMode = (alphaStatistic?.rOneYear as number) < 0;
  const t = useTranslations('index');
  const { myProfile } = useAppSelector(getUserSlice);

  const calculate = () => {
    handleChangeComposition &&
      handleChangeComposition({
        id: alpha?.id as number,
        percent: Number(compositionVal),
      });
  };

  useEffect(() => {
    setCompositionVal(structureVal || 0);
  }, [structureVal]);
  return (
    <StyleAlphaCard className='alpha-card cm-hv-card'>
      <MainNavigation href={`/alpha/${alpha?.slug}_${alpha?.id}`}>
        <AlphaTopInfo
          alpha={alpha}
          myProfile={myProfile}
          unCheckedRed={unCheckedRed}
          enableFollowHeart={enableFollowHeart}
        />
      </MainNavigation>
      <AlphaBodyStatisticInfo
        isRedMode={isRedMode}
        alphaStatistic={alphaStatistic}
      />
      <AlphaPnlChart
        isRedMode={isRedMode}
        dataFilePath={alpha?.pnlPath}
        id={alpha?.id}
        dob={alpha?.dob}
      />
      <BottomStatus status={alpha?.status} />
      <Divider sx={{ my: 1.5 }} />
      {isBotWaitingComposition && (
        <Alert severity='info' sx={{ padding: '0 10px', fontSize: '13px' }}>
          {t('processing_composition')}
        </Alert>
      )}
      {!!structureVal && isShowCompositionVal && !isBotWaitingComposition && (
        <Stack>
          <Box
            sx={{ width: '6px', borderRadius: '2px', background: '#B1BCFF' }}
          />
          <Typography variant={'body' as any} sx={{ pl: 1 }}>
            {`${t('composition_val', {
              value: Number(structureVal || 0).toFixed(2),
            })} %`}
          </Typography>
        </Stack>
      )}
      {showInputSetComposition && (
        <Stack spacing={2} mt={2}>
          <InputBase
            fullWidth
            onChange={(e: any) => setCompositionVal(e.target.value as number)}
            value={compositionVal}
            onBlur={calculate}
            type='number'
            endAdornment={<InputAdornment position='end'>%</InputAdornment>}
            className='input-adornment'
          />
        </Stack>
      )}
    </StyleAlphaCard>
  );
}

export const BotTemporaryAlphaCard = React.memo(BotTemporaryAlphaCardComponent);
