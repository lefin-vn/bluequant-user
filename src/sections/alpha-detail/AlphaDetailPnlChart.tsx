'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { StorageUtils } from '@/utils/storage';
import { Box, Typography } from '@mui/material';
import { PnlChartInterface } from '@/dto/chart';
import { useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { useTranslations } from 'next-intl';
import { pnlAlphaDetailData } from '@/data/alpha-detail-data';
import { LineChart } from '@/components/chart/LineChart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';

export function AlphaDetailPnlChart() {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    pnlAlphaDetailData
  ) as PnlChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) => item.profit_and_loss);

  const [xData, setXData] = useState<string[]>(oXAxisData.slice(-7));
  const [yData, setYData] = useState<string[]>(oYAxisData.slice(-7));

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  const PNLPrice = 20.5;
  return (
    <CardWhiteShadow>
      <AppGrid container>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'title1Semi' as any}>{t('PNL')}</Typography>
        </AppGrid>
        <AppGrid xs={12} sm={4.5}>
          <BtnTime updateTime={(cTime) => updateChartData(cTime)} />
        </AppGrid>
      </AppGrid>
      <Box mt={{ xs: 3, sm: 4 }}>
        <Typography
          variant={'h4' as any}
          color={PNLPrice < 0 ? '#D2311B' : '#0F8A6F'}
        >
          {PNLPrice < 0 ? `-${Math.abs(PNLPrice)}%` : `+${Math.abs(PNLPrice)}%`}
        </Typography>
        <Typography mt={0.5}>{t('return_from_30_days')}</Typography>
      </Box>
      <Box
        sx={{
          mt: 4,
          minHeight: 400,
          '& .apexcharts-toolbar': { display: 'none !important' },
        }}
      >
        <PnlChartTrading
          xAxisData={xData}
          yAxisData={yData}
          lineColor={ChartUtils.pnlChartLineColor(false)}
          isShowNoData
          stokeWidth={4}
          DOB={new Date('2023-12-18')}
        />
      </Box>
    </CardWhiteShadow>
  );
}
