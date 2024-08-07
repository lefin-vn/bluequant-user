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

const BotListByPStatisticsBase = ({
  data: { data: bots },
}: {
  data: PageDto<BotDto>;
}) => {
  const searchParams = useSearchParams();

  if (!bots || bots?.length == 0) {
    return <EmptyData />;
  }

  return (
    <Box>
      <AppGrid container spacing={2}>
        {React.Children.toArray(
          bots?.length > 0 &&
            bots?.map((item: any, index) => (
              <AppGrid xs={12} sm={4}>
                <LazyLoad style={{ height: '100%' }} height={200} offset={200}>
                  <BotCard
                    bot={item}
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
