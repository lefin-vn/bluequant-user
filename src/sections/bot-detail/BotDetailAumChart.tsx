'use client';

import { CardWhiteShadow } from '@/components/Card';
import { AppGrid } from '@/components/Grid';
import { Box, Typography } from '@mui/material';
import { AumChartInterface } from '@/interface/chart-interface/chart-interface';
import { useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { useTranslations } from 'next-intl';
import { LineChart } from '@/components/chart/LineChart';
import { aumBotDetailData, botPStatsData } from '@/data/bot-detail-data';
import { ITime } from '@/interface/time-interface/time-interface';
import { BtnTime } from '@/components/button/BtnTime';
import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';

export function BotDetailAumChart() {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    aumBotDetailData
  ) as AumChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map(
    (item) => item.assets_under_management
  );

  const lastMonthChartData = ChartUtils.getChartData(
    ITime.LAST_MONTH,
    oXAxisData,
    oYAxisData
  );
  const [xData, setXData] = useState<string[]>(lastMonthChartData.xAxisData);
  const [yData, setYData] = useState<string[]>(lastMonthChartData.yAxisData);

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  return (
    <CardWhiteShadow sx={{ mt: 2 }}>
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#FFBCA7', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('title')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime updateTime={(cTime) => updateChartData(cTime)} />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: 4 }}>
        <ValueDirectionChartShare percentage={botPStatsData.rOneMonth} />
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 350,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <LineChart
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
        />
      </Box>
    </CardWhiteShadow>
  );
}
