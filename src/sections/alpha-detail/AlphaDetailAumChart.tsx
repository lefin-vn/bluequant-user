'use client';

import { AppGrid } from '@/components/Grid';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { LineChart } from '@/components/chart/LineChart';
import { LoadingChart } from '@/components/chart/loadingChart';
import { ServerSideContext } from '@/context/ServerSideContext';
import { useFetchChartData } from '@/hooks/fetch/use-fetch-chart-data';
import { alphaRequest } from '@/request/alpha.request';
import { botCompositionDailyRequest } from '@/request/bot-composition-daily.request';
import { ChartUtils } from '@/utils/chart';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useContext } from 'react';

export function AlphaDetailAumChart() {
  const t = useTranslations('index');

  const { alpha } = useContext(ServerSideContext);
  const { isLoading, chartDataConvert, updateChartData } = useFetchChartData({
    entityId: alpha?.id,
    apiFunction: botCompositionDailyRequest.getAlphaAumHistoriesById,
    dob: alpha?.dob as any,
  });

  const AumPrice = chartDataConvert?.xAxisData.length > 0 ? 0 : 0;

  return (
    <CardWhiteShadow sx={{ mt: 2, position: 'relative' }}>
      <LoadingChart isLoading={isLoading} />
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#FFBCA7', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={3.5} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('AUM')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={8}>
          <BtnTime
            updateTime={(cTime) => updateChartData(cTime)}
            isShowOneWeek
            isShowOneYear
            isShowSinceDOB
            width={800}
          />
        </AppGrid>
      </AppGrid>
      {/* <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={AumPrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {AumPrice < 0 ? `-${Math.abs(AumPrice)}%` : `+${Math.abs(AumPrice)}%`}
        </Typography>
      </Box> */}
      <Box
        sx={{
          mt: 4,
          minHeight: 350,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <LineChart
          xAxisData={chartDataConvert?.xAxisData || []}
          yAxisData={chartDataConvert?.yAxisData || []}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          isMmmDd={chartDataConvert?.xAxisData?.length < 365}
        />
      </Box>
    </CardWhiteShadow>
  );
}
