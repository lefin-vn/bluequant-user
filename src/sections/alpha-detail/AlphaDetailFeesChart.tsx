'use client';

import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { BarChart } from '@/components/chart/BarChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { AppGrid } from '@/components/Grid';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useFetchChartData } from '@/hooks/fetch/use-fetch-chart-data';
import { alphaRequest } from '@/request/alpha.request';
import { botCompositionDailyRequest } from '@/request/bot-composition-daily.request';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';

export function AlphaDetailFeesChart() {
  const t = useTranslations('index');

  const { alpha } = useContext(ServerSideContext);

  const { isLoading, chartDataConvert, updateChartData } = useFetchChartData({
    entityId: alpha?.id,
    apiFunction: botCompositionDailyRequest.getAlphaFeeHistoriesById,
    oyKey: 'fee',
  });

  const FeePrice = 0;
  return (
    <CardWhiteShadow sx={{ mt: 2 }}>
      <LoadingChart isLoading={isLoading} />

      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B8DCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>
            {t('generated_fees')}
          </Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime updateTime={(cTime) => updateChartData(cTime)} />
        </AppGrid>
      </AppGrid>
      {/* <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={FeePrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {FeePrice < 0 ? `-${Math.abs(FeePrice)}%` : `+${Math.abs(FeePrice)}%`}
        </Typography>
      </Box> */}
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <BarChart
          xAxisData={chartDataConvert?.xAxisData || []}
          yAxisData={chartDataConvert?.yAxisData || []}
          isShowNoData
          isMmmDd
        />
      </Box>
    </CardWhiteShadow>
  );
}
