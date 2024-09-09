'use client';

import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Grid2Props } from '@mui/material';
import React, { memo } from 'react';
import LazyLoad from 'react-lazyload';
import { BotCard } from './BotCard';

const BotListByStatisticBase = ({
  bots,
  isMyProfile,
  creatorId = undefined,
  itemProps,
}: {
  bots: BotDto[];
  isMyProfile?: boolean;
  creatorId?: number;
  itemProps?: Grid2Props;
}) => {
  const { myProfile } = useAppSelector(getUserSlice);

  if (!bots || bots?.length == 0) {
    return <EmptyData />;
  }

  return (
    <Box>
      <AppGrid container spacing={2}>
        {React.Children.toArray(
          bots?.length > 0 &&
            bots?.map((item: BotDto, index) => (
              <AppGrid xs={itemProps?.xs || 12} sm={itemProps?.sm || 4}>
                <LazyLoad style={{ height: '100%' }} height={200} offset={200}>
                  <BotCard
                    bot={item}
                    isMyProfile={isMyProfile}
                    botUserStatistic={item?.botUserStatistics?.find(
                      (value) => value.userId === creatorId || myProfile?.id
                    )}
                  />
                </LazyLoad>
              </AppGrid>
            ))
        )}
      </AppGrid>
    </Box>
  );
};

export const BotListByStatistic = memo(BotListByStatisticBase);
