'use client';

import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { BtnTime } from '@/components/button/BtnTime';
import { CardWhiteShadow } from '@/components/card/Card';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { AppGrid } from '@/components/Grid';
import { botStatisticData, pnlBotDetailData } from '@/data/bot-detail-data';
import { PnlChartInterface } from '@/dto/chart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { ChartUtils } from '@/utils/chart';
import { StorageUtils } from '@/utils/storage';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
};
export const BotDetailPnlChart = ({
  isShowSinceDOB = false,
  widthToggle,
}: PnlChartProps) => {
  const t = useTranslations('index');

  const originalChartData = StorageUtils.CSVContentToJSON(
    pnlBotDetailData
  ) as PnlChartInterface[];
  const oXAxisData = originalChartData.map((item) => item.timestamp);
  const oYAxisData = originalChartData.map((item) => item.profit_and_loss);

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
          <BtnTime
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={isShowSinceDOB}
            width={widthToggle || 300}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: isSmDown ? 3 : 4 }}>
        <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
        <Typography>{t('return_from_30_days')}</Typography>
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
          DOB={new Date('2023-11-30')}
        />
      </Box>
    </CardWhiteShadow>
  );
};
