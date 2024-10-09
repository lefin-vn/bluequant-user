'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { BarChart } from '@/components/chart/BarChart';
import { AppGrid } from '@/components/Grid';
import { feesAlphaDetailData } from '@/data/alpha-detail-data';
import { FeeChartInterface } from '@/dto/chart';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';

export function AlphaDetailFeesChart() {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    feesAlphaDetailData
  ) as FeeChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) =>
    item.generated_fees.replace('-', '')
  );

  const [xData, setXData] = useState<string[]>(oXAxisData.slice(-7));
  const [yData, setYData] = useState<string[]>(oYAxisData.slice(-7));

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  const FeePrice = oXAxisData.length > 0 ? 30.5 : 0;
  return (
    <CardWhiteShadow sx={{ mt: 2 }}>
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
      <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={FeePrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {FeePrice < 0 ? `-${Math.abs(FeePrice)}%` : `+${Math.abs(FeePrice)}%`}
        </Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <BarChart
          xAxisData={oXAxisData.slice(-30)}
          yAxisData={oYAxisData.slice(-30)}
          isShowNoData
          isMmmDd
        />
      </Box>
    </CardWhiteShadow>
  );
}
