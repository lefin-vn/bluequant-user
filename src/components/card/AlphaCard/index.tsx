'use client';

import { AlphaPnlChart } from '@/components/chart/AlphaPnlChart';
import { AlphaDto } from '@/dto/alpha-dto/alpha-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import { Skeleton } from '@mui/material';
import React from 'react';
import LazyLoad from 'react-lazyload';
import { AlphaBodyStatisticInfo } from './AlphaBodyStatisticInfo';
import { AlphaStateInfoStack } from './AlphaStateInfoStack';
import { AlphaTopInfo } from './AlphaTopInfo';
import { BottomStatus } from './BottomStatus';
import { BuyInfoStack } from './BuyInfoStack';
import { IAlphaCardProps } from './interface';
import { MainNavigation, StyleAlphaCard } from './style';
export function AlphaCardComponent({
  alphaStatistic,
  alpha,
  enableCheckBox = false,
  enableFollowHeart = true,
  showBtnBuy = true,
  isChecked = false,
  isOnProfile = false,
  unCheckedRed = false,
  isOverview = false,
  openModalBuyAlpha = () => {},
  handleBuyAlpha = (alpha: AlphaDto) => {},
  onCheckSelect = () => {},
  isMonthDataPnl = false,
}: IAlphaCardProps) {
  const isRedMode = (alphaStatistic?.rOneMonth as number) < 0;

  const { myProfile } = useAppSelector(getUserSlice);
  const isOwner = GenerateUtil.isOwnerAlpha(myProfile?.id, alpha);
  const isCreator = myProfile?.id === alpha?.creator?.id;

  const buyAlpha = () => {
    handleBuyAlpha(alpha);
    openModalBuyAlpha();
  };

  const isShowBottomStatus = !isOnProfile && !isOverview;

  return (
    <MainNavigation href={`/alpha/${alpha?.slug}_${alpha?.id}`}>
      <StyleAlphaCard className='alpha-card cm-hv-card'>
        <AlphaTopInfo
          alpha={alpha}
          myProfile={myProfile}
          isChecked={isChecked}
          unCheckedRed={unCheckedRed}
          onCheckSelect={onCheckSelect}
          enableCheckBox={enableCheckBox}
          enableFollowHeart={enableFollowHeart}
        />
        <AlphaBodyStatisticInfo
          isRedMode={isRedMode}
          alphaStatistic={alphaStatistic}
        />
        {(isOwner || isCreator) && isOnProfile && (
          <AlphaStateInfoStack alpha={alpha} />
        )}
        <LazyLoad
          height={64}
          once
          loading={
            <Skeleton
              variant='rectangular'
              sx={{ width: '100%', height: 64 }}
            />
          }
        >
          <AlphaPnlChart
            isRedMode={isRedMode}
            dataFilePath={alpha?.pnlPath}
            id={alpha?.id}
            dob={alpha?.dob}
            isMonthDataPnl={isMonthDataPnl}
          />
        </LazyLoad>
        <BuyInfoStack
          alpha={alpha}
          isOwner={isOwner}
          buyAlpha={buyAlpha}
          showBtnBuy={showBtnBuy}
          isOnProfile={isOnProfile}
        />
        {isShowBottomStatus && isOnProfile && (
          <BottomStatus status={alpha?.status} />
        )}
      </StyleAlphaCard>
    </MainNavigation>
  );
}

export const AlphaCard = React.memo(AlphaCardComponent);
