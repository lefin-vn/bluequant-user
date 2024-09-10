'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { StorageUtils } from '@/utils/storage';
import { Box, Theme, Typography, useMediaQuery } from '@mui/material';
import { PnlChartInterface } from '@/dto/chart';
import { useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { useTranslations } from 'next-intl';
import { botStatisticData, pnlBotDetailData } from '@/data/bot-detail-data';
import { BtnTime } from '@/components/button/BtnTime';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { ValueDirectionChartShare } from '@/common/value-direction/ValueDirectionChart';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { listChartData, startTime } from '@/data/chartdata';
import dayjs from 'dayjs';

export const LivePnlChart = ({ id }: { id?: number }) => {
  const t = useTranslations('index');

  const indexData = Number(id) % 5;
  const listTime = listChartData[indexData]?.data?.map((item, index) => {
    {
      const count = index + 1;
      const newTime = dayjs(startTime)
        .add(count, 'day')
        .format('YYYY-MM-DDTHH:mm:ss[Z]')
        .toString();
      return newTime;
    }
  });

  const oXAxisData = listTime?.map((item) => item).slice(0, 450);
  const oYAxisData = listChartData[indexData]?.data.slice(0, oXAxisData.length);

  const [xData, setXData] = useState<string[]>(oXAxisData || []);
  const [yData, setYData] = useState<string[]>(oYAxisData || []);

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  return (
    <CardWhiteShadow mt={2}>
      <AppGrid container spacing={2}>
        <AppGrid
          xs={0.6}
          sm={0.2}
          sx={{ background: '#B1BCFF', borderRadius: 1 }}
        ></AppGrid>
        <AppGrid xs={11.4} sm={7.3} sx={{ pl: 2 }}>
          <Typography variant={'body' as any}>{t('PNL')}</Typography>
        </AppGrid>
        <AppGrid sm={12}>
          <BtnTime
            updateTime={(cTime) => updateChartData(cTime)}
            isShowSinceDOB={false}
            isShowSinceTrading
            width={0}
            defaultValue={ITime.SINCE_TRADING}
          />
        </AppGrid>
      </AppGrid>
      <Box sx={{ mt: 2 }}>
        <ValueDirectionChartShare percentage={botStatisticData.rOneMonth} />
        <Typography variant={'body' as any}>
          {t('return_from_trading')}
        </Typography>
      </Box>
      <Box
        sx={{
          mt: 2,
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
          DOB={new Date('2024-09-20T07:00:00Z')}
        />
      </Box>
    </CardWhiteShadow>
  );
};
