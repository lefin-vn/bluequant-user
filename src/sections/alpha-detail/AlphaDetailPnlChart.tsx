'use client';

import { CardWhiteShadow } from '@/components/card/Card';
import { AppGrid } from '@/components/Grid';
import { StorageUtils } from '@/utils/storage';
import { Box, Typography } from '@mui/material';
import { PnlChartInterface } from '@/dto/chart';
import { useContext, useEffect, useState } from 'react';
import { ChartUtils } from '@/utils/chart';
import { useTranslations } from 'next-intl';
import { pnlAlphaDetailData } from '@/data/alpha-detail-data';
import { LineChart } from '@/components/chart/LineChart';
import { ITime } from '@/dto/storage-dto/storage.enum';
import { BtnTime } from '@/components/button/BtnTime';
import { PnlChartTrading } from '@/components/chart/PnlChartTrading';
import { listChartData, startTime } from '@/data/chartdata';
import dayjs from 'dayjs';
import { ServerSideContext } from '@/context/ServerSideContext';

type PnlChartProps = {
  isShowSinceDOB?: boolean;
  widthToggle?: number;
};

export function AlphaDetailPnlChart({
  isShowSinceDOB = false,
  widthToggle,
}: PnlChartProps) {
  const t = useTranslations('index');
  const { alpha } = useContext(ServerSideContext);

  const originalChartData = StorageUtils.CSVContentToJSON(
    pnlAlphaDetailData
  ) as PnlChartInterface[];
  // const oXAxisData = originalChartData.map((item) => item.timestamp);
  // const oYAxisData = originalChartData.map((item) => item.profit_and_loss);

  // const [xData, setXData] = useState<string[]>(oXAxisData.slice(-7));
  // const [yData, setYData] = useState<string[]>(oYAxisData.slice(-7));

  const updateChartData = (cTime: ITime) => {
    const chartData = ChartUtils.getChartData(cTime, oXAxisData, oYAxisData);
    setXData(chartData.xAxisData);
    setYData(chartData.yAxisData);
  };

  const indexData = Number(alpha?.id) % 5;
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

  const oXAxisData = listTime?.map((item) => item).slice(0, 380);
  const oYAxisData = listChartData[indexData]?.data.slice(0, oXAxisData.length);

  const [xData, setXData] = useState<string[]>(oXAxisData || []);
  const [yData, setYData] = useState<string[]>(oYAxisData || []);
  const PNLPrice = 20.5;

  // Hàm để sinh dữ liệu ngẫu nhiên
  const generateData = () => {
    setYData((yData) => {
      const newValue = listChartData[indexData]?.data[yData.length];
      setXData((xData) => {
        const lastTime = xData[xData.length - 1];
        const newTime = dayjs(lastTime)
          .add(1, 'day')
          .format('YYYY-MM-DDTHH:mm:ss[Z]')
          .toString();
        return newValue ? [...xData, newTime] : [...xData];
      });
      return newValue ? [...yData, newValue] : [...yData];
    });
  };

  // Cập nhật dữ liệu mỗi giây
  useEffect(() => {
    const interval = setInterval(() => {
      generateData();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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
          DOB={new Date('2024-09-20T07:00:00Z')}
        />
      </Box>
    </CardWhiteShadow>
  );
}
