'use client';

import { AppGrid } from '@/components/Grid';
import { BotPStatisticDto } from '@/dto/bot-dto/bot-dto';
import { PageDto } from '@/dto/common.dto';
import { Box } from '@mui/material';
import { memo, useContext } from 'react';
import { BotCard } from './BotCard';
import React from 'react';
import { EmptyData } from '@/components/EmptyData';
import { useSearchParams } from 'next/navigation';
import LazyLoad from 'react-lazyload';

const BotListByPStatisticsBase = ({
  data: { data: botPStatistics },
}: {
  data: PageDto<BotPStatisticDto>;
}) => {
  const searchParams = useSearchParams();

  if (!botPStatistics || botPStatistics?.length == 0) {
    return <EmptyData />;
  }

  return (
    <Box>
      <AppGrid container spacing={2}>
        {React.Children.toArray(
          botPStatistics?.length > 0 &&
            botPStatistics?.map((item: any, index) => (
              <AppGrid xs={12} sm={4}>
                <LazyLoad style={{ height: '100%' }} height={200} offset={50}>
                  <BotCard
                    botPStatistic={{ bot: item } as BotPStatisticDto}
                    haveOwned={
                      searchParams?.get('tab') == 'BOT' || index % 3 === 0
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
