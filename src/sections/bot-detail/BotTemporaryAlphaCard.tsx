'use client';

import { AlphaBodyStatisticInfo } from '@/components/card/AlphaCard/AlphaBodyStatisticInfo';
import { AlphaTopInfo } from '@/components/card/AlphaCard/AlphaTopInfo';
import { BottomStatus } from '@/components/card/AlphaCard/BottomStatus';
import { IAlphaCardProps } from '@/components/card/AlphaCard/interface';
import { CardWhiteShadow } from '@/components/card/Card';
import { AlphaPnlChart } from '@/components/chart/AlphaPnlChart';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Divider, Stack, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const StyleAlphaCard = styled(CardWhiteShadow)(
  ({ theme }) => ({})
) as typeof Box;

export function BotTemporaryAlphaCard({
  alphaStatistic,
  alpha,
  enableFollowHeart = true,
  unCheckedRed = false,
  structureVal,
}: IAlphaCardProps & { structureVal?: number }) {
  const isRedMode = (alphaStatistic?.rOneYear as number) < 0;
  const t = useTranslations('index');

  const { myProfile } = useAppSelector(getUserSlice);

  return (
    <StyleAlphaCard className='alpha-card cm-hv-card'>
      <AlphaTopInfo
        alpha={alpha}
        myProfile={myProfile}
        unCheckedRed={unCheckedRed}
        enableFollowHeart={enableFollowHeart}
      />
      <AlphaBodyStatisticInfo
        isRedMode={isRedMode}
        alphaStatistic={alphaStatistic}
      />
      <AlphaPnlChart isRedMode={isRedMode} dataFilePath={alpha?.pnlUrl} />
      <BottomStatus status={alpha?.status} />
      <Divider sx={{ my: 1.5 }} />
      <Stack>
        <Box
          sx={{ width: '6px', borderRadius: '2px', background: '#B1BCFF' }}
        />
        <Typography variant={'body' as any} sx={{ pl: 1 }}>
          {t('structure_val', { value: structureVal })}
        </Typography>
      </Stack>
    </StyleAlphaCard>
  );
}
