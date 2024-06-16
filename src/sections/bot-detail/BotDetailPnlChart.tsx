'use client';

import { CardWhiteShadow } from '@/components/Card';
import { AppGrid } from '@/components/Grid';
import { StorageUtils } from '@/utils/storage';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { PnlChartInterface } from '@/interface/chart-interface/chart-interface';
import { useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { useTranslations } from 'next-intl';
import { LineChart } from '@/components/chart/LineChart';
import { botPStatsData, pnlBotDetailData } from '@/data/bot-detail-data';
import { BtnTime } from '@/components/button/BtnTime';
import { ITime } from '@/interface/time-interface/time-interface';
import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';

export const BotDetailPnlChart = () => {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    pnlBotDetailData
  ) as PnlChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) => item.profit_and_loss);

  const lastMonthChartData = ChartUtils.getChartData(
    ITime.LAST_MONTH,
    oXAxisData,
    oYAxisData
  );
  const [xData, setXData] = useState<string[]>(lastMonthChartData.xAxisData);
  const [yData, setYData] = useState<string[]>(lastMonthChartData.yAxisData);

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  return (
    <CardWhiteShadow>
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('title')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime updateTime={(cTime) => updateChartData(cTime)} />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <ValueDirectionChartShare percentage={botPStatsData.rOneMonth} />
        <Typography>{t('span_return_thirty_days')}</Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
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
};
