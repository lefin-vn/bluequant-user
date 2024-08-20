'use client';

import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { BotDto } from '@/dto/bot-dto/bot-dto';
import { PageDto } from '@/dto/common.dto';
import { Box } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import React, { memo } from 'react';
import LazyLoad from 'react-lazyload';
import { BotCard } from './BotCard';
import { useAppSelector } from '@/redux/store';
import { getUserSlice } from '@/redux/slices/user-slice';

const BotListByPStatisticsBase = ({
  bots,
  isOnProfile,
}: {
  bots: BotDto[];
  isOnProfile?: boolean;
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
              <AppGrid xs={12} sm={4} className='common-hover'>
                <LazyLoad style={{ height: '100%' }} height={200} offset={200}>
                  <BotCard
                    bot={item}
                    haveCopied={
                      !isOnProfile &&
                      item?.botUserStatistic?.some(
                        (value) => value.userId === myProfile?.id
                      )
                    }
                  />
                </LazyLoad>
              </AppGrid>
            ))
        )}
      </AppGrid>
    </Box>
  );
};

export const BotListByPStatistics = memo(BotListByPStatisticsBase);
