'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { BarChart } from '@/components/chart/BarChart';
import { AppGrid } from '@/components/Grid';
import { botStatisticData, feesBotDetailData } from '@/data/bot-detail-data';
import { FeeChartInterface } from '@/dto/chart';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';

export function BotDetailFeesChart() {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    feesBotDetailData
  ) as FeeChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) =>
    item.generated_fees.replace('-', '')
  );

  const lastMonthChartData = ChartUtils.getChartData(
    ITime.ONE_MONTH,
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
      <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <Typography variant='h4'>
          {t('amount_usdt_value', { value: botStatisticData.rOneMonth })}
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
